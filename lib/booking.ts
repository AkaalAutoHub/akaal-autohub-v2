import { z } from "zod";
import { services } from "./content/services";

/**
 * Booking request schema, shared by the form (client) and /api/book (server)
 * so the two can never drift. The form validates `bookingFormSchema`; the route
 * validates `bookingRequestSchema`, which adds the idempotency key the form
 * generates on mount.
 */

export const SERVICE_OPTIONS = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "fleet", label: "Fleet & commercial" },
  { value: "not-sure", label: "Not sure" },
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number]["value"];

const SERVICE_VALUES = SERVICE_OPTIONS.map((o) => o.value) as [ServiceOption, ...ServiceOption[]];

export const isServiceOption = (v: string | null | undefined): v is ServiceOption =>
  typeof v === "string" && (SERVICE_VALUES as string[]).includes(v);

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

/** Empty inputs post as "" — treat that as "not given". */
const optionalEmail = z
  .union([z.literal(""), z.email("Enter a valid email address.")])
  .transform((v) => v || undefined);

const optionalDate = z
  .union([z.literal(""), z.iso.date("Enter a date as YYYY-MM-DD.")])
  .transform((v) => v || undefined);

export const bookingFormSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Keep your name under 100 characters."),
  phone,
  email: optionalEmail,
  vehicle: z
    .string()
    .trim()
    .min(1, "Enter the year, make and model.")
    .max(120, "Keep the vehicle under 120 characters."),
  // "" is the select's placeholder, so it is a valid input but never a valid output.
  service: z.union([z.literal(""), z.enum(SERVICE_VALUES)]).transform((v, ctx) => {
    if (v === "") {
      ctx.addIssue({ code: "custom", message: "Choose a service." });
      return z.NEVER;
    }
    return v;
  }),
  preferredDate: optionalDate,
  message: z.string().trim().max(1000, "Keep your message under 1,000 characters."),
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
