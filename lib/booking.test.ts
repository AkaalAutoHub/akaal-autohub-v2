import { afterEach, describe, expect, it, vi } from "vitest";
import {
  bookingFormSchema,
  bookingRef,
  bookingRequestSchema,
  formatPhone,
  isServiceOption,
  SERVICE_OPTIONS,
  shopToday,
  TIME_WINDOWS,
} from "./booking";
import { services } from "./content/services";

const base = {
  vehicleYear: 2015,
  vehicleMake: "Honda",
  vehicleModel: "Civic",
  vehicleNotes: "",
  service: "brakes",
  preferredDate: "2099-05-04",
  preferredTimeWindow: "flexible",
  name: "Emily Bishop",
  phone: "639-637-0009",
  email: "emily@example.com",
  notes: "",
  smsConsent: true,
  website: "",
};

const parse = (overrides: Record<string, unknown> = {}) =>
  bookingFormSchema.safeParse({ ...base, ...overrides });

const firstError = (overrides: Record<string, unknown>) => {
  const r = parse(overrides);
  if (r.success) throw new Error("expected a validation error");
  return r.error.issues[0].message;
};

describe("phone", () => {
  it.each([
    ["(639) 637-0009", "+16396370009"],
    ["639.637.0009", "+16396370009"],
    ["+1 639 637 0009", "+16396370009"],
    ["1-639-637-0009", "+16396370009"],
  ])("normalises %s to E.164", (input, e164) => {
    const r = parse({ phone: input });
    expect(r.success && r.data.phone).toBe(e164);
  });

  it.each(["637-0009", "+44 20 7946 0958", "2-639-637-0009"])("rejects %s", (input) => {
    expect(firstError({ phone: input })).toBe("Enter a 10-digit phone number.");
  });

  it("requires a value", () => {
    expect(firstError({ phone: "   " })).toBe("Enter a phone number.");
  });
});

describe("vehicle", () => {
  it("requires year, make and model", () => {
    // An empty number input reaches the schema as NaN.
    expect(firstError({ vehicleYear: Number.NaN })).toBe("Enter the year.");
    expect(firstError({ vehicleMake: " " })).toBe("Enter the make.");
    expect(firstError({ vehicleModel: "" })).toBe("Enter the model.");
  });

  it("keeps the year plausible", () => {
    expect(firstError({ vehicleYear: 1949 })).toBe("Enter a year from 1950 on.");
    expect(firstError({ vehicleYear: new Date().getFullYear() + 3 })).toBe("Check the year.");
    expect(parse({ vehicleYear: new Date().getFullYear() + 2 }).success).toBe(true);
  });
});

describe("date and time", () => {
  afterEach(() => vi.useRealTimers());

  it("requires a real date that isn't in the past", () => {
    expect(firstError({ preferredDate: "" })).toBe("Choose a date.");
    expect(firstError({ preferredDate: "2099-13-40" })).toBe("Enter a date as YYYY-MM-DD.");
    expect(firstError({ preferredDate: "2020-01-02" })).toBe("Choose today or a later date.");
  });

  it("goes by the date in Saskatoon, not in UTC", () => {
    // 8 pm on Nov 29 in Saskatoon is already Nov 30 in UTC, where the Worker runs.
    vi.useFakeTimers({ now: new Date("2026-11-30T02:00:00Z") });
    expect(shopToday()).toBe("2026-11-29");
    expect(parse({ preferredDate: "2026-11-29" }).success).toBe(true);
    expect(parse({ preferredDate: "2026-11-28" }).success).toBe(false);
  });

  it("offers Maple's four windows, labelled with the shop's hours", () => {
    expect(TIME_WINDOWS.map((t) => t.value)).toEqual(["morning", "afternoon", "evening", "flexible"]);
    expect(TIME_WINDOWS[0].label).toBe("Morning (9:30 am – 12 pm)");
    expect(TIME_WINDOWS[2].label).toBe("Evening (4 – 6:30 pm)");
    expect(firstError({ preferredTimeWindow: "midnight" })).toBe("Choose a time window.");
  });
});

describe("contact and notes", () => {
  it("requires a valid email", () => {
    expect(firstError({ email: "" })).toBe("Enter your email.");
    expect(firstError({ email: "not-an-email" })).toBe("Enter a valid email address.");
  });

  it("caps the notes at 800 characters", () => {
    expect(parse({ notes: "x".repeat(800) }).success).toBe(true);
    expect(firstError({ notes: "x".repeat(801) })).toBe("Keep your notes under 800 characters.");
  });
});

describe("service", () => {
  it("rejects an empty choice", () => {
    expect(firstError({ service: "" })).toBe("Choose a service.");
  });

  it("rejects a value that is not on the list", () => {
    expect(parse({ service: "oil-change" }).success).toBe(false);
  });

  it("offers every bookable service category plus not-sure", () => {
    const values = SERVICE_OPTIONS.map((o) => o.value);
    expect(values).toEqual([...services.filter((s) => s.bookable !== false).map((s) => s.slug), "not-sure"]);
    // Maple's admin has no name for this slug yet; alignment is booked as suspension.
    expect(isServiceOption("wheel-alignment")).toBe(false);
    expect(values.every(isServiceOption)).toBe(true);
    expect(isServiceOption("oil-change")).toBe(false);
    expect(isServiceOption(null)).toBe(false);
  });
});

describe("consent and spam", () => {
  it("requires SMS consent", () => {
    expect(firstError({ smsConsent: false })).toBe("Tick the box so we can text you.");
  });

  it("fails validation when the honeypot is filled", () => {
    expect(parse({ website: "http://spam.example" }).success).toBe(false);
  });
});

describe("request schema", () => {
  it("requires a UUID idempotency key", () => {
    expect(bookingRequestSchema.safeParse({ ...base, idempotencyKey: "abc" }).success).toBe(false);
    expect(
      bookingRequestSchema.safeParse({ ...base, idempotencyKey: "3b241101-e2bb-4255-8caf-4136c566a962" })
        .success,
    ).toBe(true);
  });
});

describe("helpers", () => {
  it("derives the customer reference from the key", () => {
    expect(bookingRef("3b241101-e2bb-4255-8caf-4136c566a962")).toBe("AK-3B241101");
  });

  it("formats E.164 for display", () => {
    expect(formatPhone("+16396370009")).toBe("(639) 637-0009");
  });
});
