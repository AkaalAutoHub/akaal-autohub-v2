import { describe, expect, it } from "vitest";
import type { BookingInsert } from "../bookings";
import { newBookingEmail } from "./templates";

const booking: BookingInsert = {
  reference: "AK-3B241101",
  idempotency_key: "3b241101-e2bb-4255-8caf-4136c566a962",
  brand: "akaal",
  vehicle_year: 2018,
  vehicle_make: "Ford",
  vehicle_model: "F-150",
  vehicle_notes: null,
  service: "brakes",
  preferred_date: "2026-12-05",
  preferred_time_window: "morning",
  contact_name: "Cora Peters",
  contact_phone: "(306) 555-0123",
  contact_email: "cora@example.com",
  notes: null,
  sms_consent_text: "yes",
};

describe("new-booking email", () => {
  it("escapes everything the customer typed", () => {
    const nasty = '<img src=x onerror="alert(1)">';
    const { html } = newBookingEmail(
      { ...booking, contact_name: nasty, notes: nasty, vehicle_notes: nasty },
      null,
    );
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
  });

  it("names the day the customer picked, whatever zone the server is in", () => {
    expect(newBookingEmail(booking, null).text).toContain("Saturday, December 5, 2026");
  });

  it("uses service and time labels, not slugs", () => {
    const { text, subject } = newBookingEmail(booking, "https://example.test/admin/1");
    expect(subject).toBe("[Akaal AutoHub AK-3B241101] Brakes · Cora Peters · 2018 Ford F-150");
    expect(text).toContain("Window: Morning (9:30 am – 12 pm)");
    expect(text).toContain("Phone: (306) 555-0123");
  });
});
