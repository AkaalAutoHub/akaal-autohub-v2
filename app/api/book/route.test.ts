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

describe("POST /api/book — without GHL_WEBHOOK_URL", () => {
  it("fails closed in production", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", "");
    vi.stubEnv("NODE_ENV", "production");
    const res = await post(valid);
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ ok: false, error: "Online booking isn't available right now." });
  });

  it("logs instead of sending in development", async () => {
    vi.stubEnv("GHL_WEBHOOK_URL", "");
    vi.stubEnv("NODE_ENV", "development");
    const res = await post(valid);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, ref: "DEV-3B241101" });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("POST /api/book — forwarding to GoHighLevel", () => {
  beforeEach(() => {
    vi.stubEnv("GHL_WEBHOOK_URL", "https://hooks.example.test/ghl");
  });

  it("forwards a normalised payload and returns the reference", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 200 }));
    const res = await post(valid);

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, ref: "AK-3B241101" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hooks.example.test/ghl");
    expect(init.method).toBe("POST");
    const sent = JSON.parse(init.body);
    expect(sent).toMatchObject({
      ref: "AK-3B241101",
      idempotencyKey: KEY,
      source: "akaalautohub.ca/book",
      name: "Cora Peters",
      phone: "+13065550123",
      email: "cora@example.com",
      vehicle: "2018 Ford F-150",
      vehicleYear: 2018,
      vehicleMake: "Ford",
      vehicleModel: "F-150",
      vehicleNotes: null,
      service: "brakes",
      preferredDate: "2099-05-04",
      preferredTimeWindow: "morning",
      message: "Grinding noise when braking.",
      smsConsent: true,
    });
    // The honeypot never reaches the CRM.
    expect(sent).not.toHaveProperty("website");
  });

  it.each([401, 404, 500])("reports an upstream %i as a bad gateway, not as the client's fault", async (status) => {
    fetchMock.mockResolvedValue(new Response(null, { status }));
    const res = await post(valid);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ ok: false, error: "We couldn't send your request." });
  });

  it("reports a timeout as a gateway timeout", async () => {
    fetchMock.mockRejectedValue(Object.assign(new Error("timed out"), { name: "TimeoutError" }));
    const res = await post(valid);
    expect(res.status).toBe(504);
  });

  it("reports a network failure as a bad gateway", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));
    const res = await post(valid);
    expect(res.status).toBe(502);
  });
});
