import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const KEY = "3b241101-e2bb-4255-8caf-4136c566a962";

const valid = {
  vehicleYear: 2018,
  vehicleMake: "Ford",
  vehicleModel: "F-150",
  vehicleNotes: "",
  service: "brakes",
  preferredDate: "2099-05-04",
  preferredTimeWindow: "morning",
  name: "Cora Peters",
  phone: "(306) 555-0123",
  email: "cora@example.com",
  notes: "Grinding noise when braking.",
  smsConsent: true,
  website: "",
  idempotencyKey: KEY,
};

const post = (body: unknown) =>
  POST(
    new Request("http://localhost/api/book", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/book — input handling", () => {
  it("rejects a body that is not JSON", async () => {
    const res = await post("not json");
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ ok: false, error: "That request could not be read." });
  });

  it("rejects an invalid booking without contacting the CRM", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", "https://hooks.example.test/ghl");
    const res = await post({ ...valid, phone: "123" });
    expect(res.status).toBe(400);
    expect((await res.json()).ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects a request without an idempotency key", async () => {
    const { idempotencyKey: _omit, ...rest } = valid;
    void _omit;
    const res = await post(rest);
    expect(res.status).toBe(400);
  });

  it("answers a filled honeypot with a fake success and drops it", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", "https://hooks.example.test/ghl");
    const res = await post({ ...valid, website: "http://spam.example" });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.ref).toMatch(/^AK-[0-9A-F]{8}$/);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

const SUPABASE = "https://db.example.test";
const RESEND = "https://api.resend.com/emails";
const HOOK = "https://hooks.example.test/ghl";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

type Call = { url: string; method: string; headers: Headers; body: Record<string, unknown> };
const calls = (): Call[] =>
  fetchMock.mock.calls.map(([input, init]) => ({
    url: String(input instanceof Request ? input.url : input),
    method: (init?.method ?? "GET").toUpperCase(),
    headers: new Headers(init?.headers),
    body: init?.body ? JSON.parse(String(init.body)) : {},
  }));
const callsTo = (part: string) => calls().filter((c) => c.url.includes(part));

/** Routes each fetch to the first handler whose key is in the URL; a handler may throw to simulate an outage. */
const respond = (handlers: Record<string, () => Response | Promise<Response>>) =>
  fetchMock.mockImplementation(async (input: unknown) => {
    const url = String(input instanceof Request ? input.url : input);
    const match = Object.keys(handlers).find((part) => url.includes(part));
    if (!match) throw new Error(`unexpected fetch ${url}`);
    return handlers[match]();
  });

const healthy = {
  register_rate_hit: () => json(true),
  "rest/v1/bookings": () => json({ id: "11111111-2222-4333-8444-555555555555" }, 201),
  "api.resend.com": () => json({ id: "email-1" }),
  "hooks.example.test": () => new Response(null, { status: 200 }),
};

const useDatabase = () => {
  vi.stubEnv("SUPABASE_URL", SUPABASE);
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "service-key");
};
const useEmail = () => {
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("BOOKING_NOTIFY_FROM", "Akaal AutoHub <bookings@example.test>");
  vi.stubEnv("BOOKING_NOTIFY_TO", "shop@example.test");
};

beforeEach(() => {
  for (const name of [
    "GHL_WEBHOOK_URL",
    "SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
    "RESEND_API_KEY",
    "BOOKING_NOTIFY_FROM",
    "BOOKING_NOTIFY_TO",
  ]) {
    vi.stubEnv(name, "");
  }
});

describe("POST /api/book — nothing configured", () => {
  it("fails closed in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const res = await post(valid);
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ ok: false, error: "Online booking isn't available right now." });
  });

  it("logs instead of sending in development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const res = await post(valid);
    expect(await res.json()).toEqual({ ok: true, ref: "DEV-3B241101" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("POST /api/book — saving and notifying", () => {
  beforeEach(() => {
    useDatabase();
    useEmail();
  });

  it("saves the booking to Maple's table as Akaal's, emails the shop, then records the email", async () => {
    respond(healthy);
    const res = await post(valid);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, ref: "AK-3B241101" });

    const [insert, update] = callsTo("rest/v1/bookings");
    expect(insert.method).toBe("POST");
    expect(insert.headers.get("apikey")).toBe("service-key");
    expect(insert.body).toMatchObject({
      reference: "AK-3B241101",
      idempotency_key: KEY,
      brand: "akaal",
      vehicle_year: 2018,
      vehicle_make: "Ford",
      vehicle_model: "F-150",
      vehicle_notes: null,
      service: "brakes",
      preferred_date: "2099-05-04",
      preferred_time_window: "morning",
      contact_phone: "(306) 555-0123",
      contact_email: "cora@example.com",
      notes: "Grinding noise when braking.",
    });
    expect(insert.body.sms_consent_text).toMatch(/consent to receive text messages/);
    expect(insert.body).not.toHaveProperty("website");
    expect(update.method).toBe("PATCH");
    expect(update.body).toHaveProperty("email_sent_at");

    const [email] = callsTo(RESEND);
    expect(email.body).toMatchObject({ to: "shop@example.test", reply_to: "cora@example.com" });
    expect(email.body.text).toContain("https://mapleauto.studio/admin/11111111-2222-4333-8444-555555555555");
    expect(callsTo(HOOK)).toHaveLength(0);
  });

  it("also forwards to GoHighLevel when its webhook is set", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", HOOK);
    respond(healthy);
    await post(valid);
    expect(callsTo(HOOK)[0].body).toMatchObject({
      ref: "AK-3B241101",
      phone: "+13065550123",
      vehicle: "2018 Ford F-150",
      preferredTimeWindow: "morning",
      message: "Grinding noise when braking.",
      smsConsent: true,
    });
  });

  // A retry breaks both unique constraints; Postgres reports `reference` first.
  const clash = () =>
    json(
      {
        code: "23505",
        message: 'duplicate key value violates unique constraint "bookings_reference_key"',
        details: "Key (reference)=(AK-3B241101) already exists.",
        hint: null,
      },
      409,
    );

  it("treats a retry of a saved request as success, without a second email", async () => {
    respond({
      "idempotency_key=eq.": () => json([{ id: "11111111-2222-4333-8444-555555555555" }]),
      ...healthy,
      "rest/v1/bookings": clash,
    });
    const res = await post(valid);
    expect(await res.json()).toEqual({ ok: true, ref: "AK-3B241101" });
    expect(callsTo(RESEND)).toHaveLength(0);
  });

  it("does not mistake another booking's reference for a retry", async () => {
    respond({ "idempotency_key=eq.": () => json([]), ...healthy, "rest/v1/bookings": clash });
    const res = await post(valid);
    expect(res.status).toBe(200);
    expect(callsTo(RESEND)[0].body.text).toContain("only copy");
  });

  it("still reaches the shop by email when the database is down, and says it's the only copy", async () => {
    respond({
      ...healthy,
      register_rate_hit: () => Promise.reject(new TypeError("fetch failed")),
      "rest/v1/bookings": () => json({ code: "XX000", message: "paused", details: null, hint: null }, 503),
    });
    const res = await post(valid);
    expect(res.status).toBe(200);
    expect(callsTo(RESEND)[0].body.text).toContain("only copy");
    expect(callsTo("rest/v1/bookings").every((c) => c.method === "POST")).toBe(true);
  });

  it("keeps the booking when the email fails", async () => {
    respond({ ...healthy, "api.resend.com": () => json({ message: "domain not verified" }, 403) });
    const res = await post(valid);
    expect(res.status).toBe(200);
    // Not marked as emailed, so the admin page flags it.
    expect(callsTo("rest/v1/bookings")).toHaveLength(1);
  });

  it("tells the customer when nothing got through", async () => {
    respond({
      ...healthy,
      "rest/v1/bookings": () => json({ code: "XX000", message: "down", details: null, hint: null }, 500),
      "api.resend.com": () => Promise.reject(Object.assign(new Error("timed out"), { name: "TimeoutError" })),
    });
    const res = await post(valid);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, error: "We couldn't send your request." });
  });
});

describe("POST /api/book — rate limit", () => {
  const from = (ip: string | null) =>
    POST(
      new Request("http://localhost/api/book", {
        method: "POST",
        headers: { "content-type": "application/json", ...(ip ? { "cf-connecting-ip": ip } : {}) },
        body: JSON.stringify(valid),
      }),
    );

  beforeEach(useDatabase);

  it("turns away a connection that is over the limit", async () => {
    respond({ ...healthy, register_rate_hit: () => json(false) });
    const res = await from("203.0.113.9");
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("3600");
    expect(callsTo("rest/v1/bookings")).toHaveLength(0);
  });

  it("never sends the visitor's address to the database", async () => {
    respond(healthy);
    await from("203.0.113.9");
    const limiter = callsTo("register_rate_hit");
    expect(limiter).toHaveLength(2);
    expect(JSON.stringify(limiter.map((c) => [c.url, c.body]))).not.toContain("203.0.113.9");
  });

  it("lets the booking through when the limiter itself fails", async () => {
    respond({ ...healthy, register_rate_hit: () => json({ message: "boom" }, 500) });
    expect((await from("203.0.113.9")).status).toBe(200);
  });
});

describe("POST /api/book — GoHighLevel only", () => {
  beforeEach(() => vi.stubEnv("GHL_WEBHOOK_URL", HOOK));

  it.each([401, 404, 500])("reports an upstream %i as a bad gateway, not as the client's fault", async (status) => {
    respond({ "hooks.example.test": () => new Response(null, { status }) });
    const res = await post(valid);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, error: "We couldn't send your request." });
  });

  it("succeeds when the webhook accepts it", async () => {
    respond({ "hooks.example.test": () => new Response(null, { status: 200 }) });
    expect((await post(valid)).status).toBe(200);
  });
});
