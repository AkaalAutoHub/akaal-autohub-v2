/**
 * Bookings are saved in Maple Auto Studio's database (same owner), in its
 * `bookings` table with brand "akaal", so both shops share one admin and one
 * phone app. This mirrors that table: autoshop-app, apps/web/supabase/migrations.
 */
import { SERVICE_OPTIONS, TIME_WINDOWS } from "./booking";

export type BookingRow = {
  id: string;
  reference: string;
  idempotency_key: string;
  status: "new" | "confirmed" | "declined" | "completed" | "no_show";
  brand: "maple" | "akaal";
  vehicle_year: number;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_notes: string | null;
  service: string;
  /** YYYY-MM-DD */
  preferred_date: string;
  preferred_time_window: string;
  contact_name: string;
  /** As shown to people, "(306) 555-0123", like the numbers Maple's own form saves. */
  contact_phone: string;
  contact_email: string;
  notes: string | null;
  sms_consent_text: string | null;
  /** When the shop's new-booking email went out; null flags it in Maple's admin. */
  email_sent_at: string | null;
  created_at: string;
  updated_at: string;
};

export type BookingInsert = Omit<BookingRow, "id" | "status" | "email_sent_at" | "created_at" | "updated_at">;

export const serviceLabel = (slug: string) =>
  SERVICE_OPTIONS.find((o) => o.value === slug)?.label ?? slug;

export const timeWindowLabel = (value: string) =>
  TIME_WINDOWS.find((t) => t.value === value)?.label.replace("I'm flexible", "Flexible") ?? value;

export const vehicleLabel = (b: Pick<BookingRow, "vehicle_year" | "vehicle_make" | "vehicle_model">) =>
  `${b.vehicle_year} ${b.vehicle_make} ${b.vehicle_model}`;

/** "2026-12-05" → "Saturday, December 5, 2026". UTC, so a plain date never shifts a day. */
export function formatDay(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "UTC",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}
