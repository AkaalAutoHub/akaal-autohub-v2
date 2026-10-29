import { describe, expect, it } from "vitest";
import {
  bookingFormSchema,
  bookingRef,
  bookingRequestSchema,
  formatPhone,
  isServiceOption,
  SERVICE_OPTIONS,
} from "./booking";
import { services } from "./content/services";

const base = {
  name: "Emily Bishop",
  phone: "639-637-0009",
  email: "",
  vehicle: "2015 Honda Civic",
  service: "maintenance",
  preferredDate: "",
  message: "",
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

describe("optional fields", () => {
  it("treats empty email and date as not given", () => {
    const r = parse();
    expect(r.success && r.data.email).toBeUndefined();
    expect(r.success && r.data.preferredDate).toBeUndefined();
  });

  it("validates email and date when given", () => {
    expect(firstError({ email: "not-an-email" })).toBe("Enter a valid email address.");
    expect(firstError({ preferredDate: "2026-13-40" })).toBe("Enter a date as YYYY-MM-DD.");
    expect(parse({ email: "cora@example.com", preferredDate: "2026-11-03" }).success).toBe(true);
  });

  it("caps the message at 1,000 characters", () => {
    expect(parse({ message: "x".repeat(1000) }).success).toBe(true);
    expect(firstError({ message: "x".repeat(1001) })).toBe("Keep your message under 1,000 characters.");
  });
});

describe("service", () => {
  it("rejects the select's empty placeholder", () => {
    expect(firstError({ service: "" })).toBe("Choose a service.");
  });

  it("rejects a value that is not on the list", () => {
    expect(parse({ service: "oil-change" }).success).toBe(false);
  });

  it("offers every service category plus fleet and not-sure", () => {
    const values = SERVICE_OPTIONS.map((o) => o.value);
    expect(values).toEqual([...services.map((s) => s.slug), "fleet", "not-sure"]);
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
