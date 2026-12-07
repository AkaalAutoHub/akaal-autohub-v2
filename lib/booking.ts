import { z } from "zod";
import { business } from "./content/business";
import { services } from "./content/services";
import { formatTime } from "./hours";

/**
 * Booking request schema, shared by the form (client) and /api/book (server)
 * so the two can never drift. The form validates `bookingFormSchema`; the route
 * validates `bookingRequestSchema`, which adds the idempotency key the form
 * generates on mount. The fields and limits match Maple's booking form; phone
 * stays Canadian-only (GoHighLevel texts it) and SMS consent is Akaal's own.
 */

export const SERVICE_OPTIONS = [
  ...services.filter((s) => s.bookable !== false).map((s) => ({ value: s.slug, label: s.name })),
  { value: "not-sure", label: "Not sure" },
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number]["value"];

const SERVICE_VALUES = SERVICE_OPTIONS.map((o) => o.value) as [ServiceOption, ...ServiceOption[]];

export const isServiceOption = (v: string | null | undefined): v is ServiceOption =>
  typeof v === "string" && (SERVICE_VALUES as string[]).includes(v);

const weekday = business.hours.find((h) => h.dayOfWeek.includes("Monday"));

export const TIME_WINDOWS = [
  { value: "morning", label: weekday?.open ? `Morning (${formatTime(weekday.open)} – 12 pm)` : "Morning" },
  { value: "afternoon", label: "Afternoon (12 – 4 pm)" },
  { value: "evening", label: weekday?.close ? `Evening (4 – ${formatTime(weekday.close)})` : "Evening" },
  { value: "flexible", label: "I'm flexible" },
] as const;

const TIME_WINDOW_VALUES = ["morning", "afternoon", "evening", "flexible"] as const;

/**
 * Today at the shop, YYYY-MM-DD. Pinned to Saskatchewan time because the Worker
 * runs in UTC, where the date rolls over at 6 pm local and would reject "today".
 */
export const shopToday = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Regina" }).format(new Date());

/** Canadian numbers only: 10 digits, with or without a leading 1 / +1. Normalised to E.164. */
const phone = z
  .string()
  .trim()
  .min(1, "Enter a phone number.")
  .transform((raw, ctx) => {
    let digits = raw.replace(/\D/g, "");
    if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
    if (digits.length !== 10) {
      ctx.addIssue({ code: "custom", message: "Enter a 10-digit phone number." });
      return z.NEVER;
    }
    return `+1${digits}`;
  });

export const bookingFormSchema = z.object({
  // The upper bound is a refine, not a module-scope constant: on Workers the
  // clock reads 1970 until a request is being handled.
  vehicleYear: z
    .number({ error: "Enter the year." })
    .int("Enter the year as a whole number.")
    .min(1950, "Enter a year from 1950 on.")
    .refine((y) => y <= new Date().getFullYear() + 2, "Check the year."),
  vehicleMake: z.string().trim().min(1, "Enter the make.").max(40, "Keep the make under 40 characters."),
  vehicleModel: z
    .string()
    .trim()
    .min(1, "Enter the model.")
    .max(60, "Keep the model under 60 characters."),
  vehicleNotes: z.string().trim().max(200, "Keep this under 200 characters."),
  service: z.enum(SERVICE_VALUES, { error: "Choose a service." }),
  preferredDate: z
    .string()
    .min(1, "Choose a date.")
    .pipe(z.iso.date("Enter a date as YYYY-MM-DD."))
    .refine((d) => d >= shopToday(), "Choose today or a later date."),
  preferredTimeWindow: z.enum(TIME_WINDOW_VALUES, { error: "Choose a time window." }),
  name: z.string().trim().min(2, "Enter your name.").max(80, "Keep your name under 80 characters."),
  phone,
  email: z
    .string()
    .trim()
    .min(1, "Enter your email.")
    .max(120, "Keep your email under 120 characters.")
    .pipe(z.email("Enter a valid email address.")),
  notes: z.string().trim().max(800, "Keep your notes under 800 characters."),
  smsConsent: z.boolean().refine((v) => v, { message: "Tick the box so we can text you." }),
  /** Honeypot. People never see it; anything in it marks the request as spam. */
  website: z.string().max(0).optional(),
});

export const bookingRequestSchema = bookingFormSchema.extend({
  idempotencyKey: z.uuid(),
});

export type BookingFormInput = z.input<typeof bookingFormSchema>;
export type BookingFormValues = z.output<typeof bookingFormSchema>;
export type BookingRequest = z.output<typeof bookingRequestSchema>;

export type BookingResponse = { ok: true; ref: string } | { ok: false; error: string };

/** Reference shown to the customer and sent to the CRM: AK- + the key's first block. */
export const bookingRef = (idempotencyKey: string) =>
  `AK-${idempotencyKey.slice(0, 8).toUpperCase()}`;

/** "+16396370009" → "(639) 637-0009", matching business.phone.display. */
export const formatPhone = (e164: string) => {
  const d = e164.replace(/\D/g, "").slice(-10);
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};
