import {
  bookingRef,
  bookingRequestSchema,
  formatPhone,
  type BookingRequest,
  type BookingResponse,
} from "@/lib/booking";
import type { BookingInsert } from "@/lib/bookings";
import { business } from "@/lib/content/business";
import { smsConsent } from "@/lib/content/legal";
import { emailConfigured, notifyTo, sendEmail } from "@/lib/email/send";
import { newBookingEmail } from "@/lib/email/templates";
import { BOOKING_TIERS, clientIp, retryAfter } from "@/lib/rate-limit";
import { getDb, type Db } from "@/lib/supabase";

/**
 * POST /api/book — validates a booking request, saves it to Maple Auto Studio's
 * database as an Akaal booking (where the owner's admin page and phone app pick
 * it up), emails the shop, and forwards it to GoHighLevel when GHL_WEBHOOK_URL
 * is set. The customer sees success if any one of those got through, so no
 * single outage loses a booking.
 */

/** Maple's admin, where Akaal bookings are managed. */
const adminBase = () => (process.env.MAPLE_ADMIN_URL ?? "https://mapleauto.studio/admin").replace(/\/+$/, "");

const UPSTREAM_TIMEOUT_MS = 8000;
const SEND_FAILED = "We couldn't send your request.";

const reply = (body: BookingResponse, status = 200, headers?: HeadersInit) =>
  Response.json(body, { status, headers });

const honeypotFilled = (body: unknown) =>
  typeof body === "object" &&
  body !== null &&
  "website" in body &&
  typeof body.website === "string" &&
  body.website.trim() !== "";

const toRow = (b: BookingRequest): BookingInsert => ({
  reference: bookingRef(b.idempotencyKey),
  idempotency_key: b.idempotencyKey,
  brand: "akaal",
  vehicle_year: b.vehicleYear,
  vehicle_make: b.vehicleMake,
  vehicle_model: b.vehicleModel,
  vehicle_notes: b.vehicleNotes || null,
  service: b.service,
  preferred_date: b.preferredDate,
  preferred_time_window: b.preferredTimeWindow,
  contact_name: b.name,
  contact_phone: formatPhone(b.phone),
  contact_email: b.email,
  notes: b.notes || null,
  // The schema rejects the request unless this box was ticked.
  sms_consent_text: smsConsent,
});

type Saved = { id: string } | "duplicate" | null;

async function save(db: Db, row: BookingInsert): Promise<Saved> {
  const { data, error } = await db.from("bookings").insert(row).select("id").single();
  if (!error) return { id: data.id };
  // A unique clash is usually a retry of a request we already have. Look it up rather than
  // read the message: a retry breaks two constraints and Postgres names only the first.
  if (error.code === "23505") {
    const { data: existing } = await db
      .from("bookings")
      .select("id")
      .eq("idempotency_key", row.idempotency_key)
      .maybeSingle();
    if (existing) return "duplicate";
  }
  console.error(`[api/book] could not save ${row.reference}`, error.code, error.message);
  return null;
}

async function forward(webhookUrl: string, booking: BookingRequest, row: BookingInsert): Promise<boolean> {
  const payload = {
    ref: row.reference,
    idempotencyKey: row.idempotency_key,
    source: `${business.domain}/book`,
    submittedAt: new Date().toISOString(),
    name: booking.name,
    phone: booking.phone, // E.164 for the CRM
    email: booking.email,
    // One line for the CRM contact card, plus the parts for field mapping.
    vehicle: `${booking.vehicleYear} ${booking.vehicleMake} ${booking.vehicleModel}`,
    vehicleYear: booking.vehicleYear,
    vehicleMake: booking.vehicleMake,
    vehicleModel: booking.vehicleModel,
    vehicleNotes: row.vehicle_notes,
    service: booking.service,
    preferredDate: booking.preferredDate,
    preferredTimeWindow: booking.preferredTimeWindow,
    message: booking.notes,
    smsConsent: true,
  };
  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!upstream.ok) console.error(`[api/book] webhook responded ${upstream.status} for ${row.reference}`);
    return upstream.ok;
  } catch (err) {
    console.error(`[api/book] webhook failed for ${row.reference}`, err);
    return false;
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ ok: false, error: "That request could not be read." }, 400);
  }

  // Bots fill the hidden field. Answer as if it worked and drop the request.
  if (honeypotFilled(body)) {
    return reply({ ok: true, ref: bookingRef(crypto.randomUUID()) });
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return reply({ ok: false, error: "Check the highlighted fields and try again." }, 400);
  }

  const booking = parsed.data;
  const row = toRow(booking);
  const ref = row.reference;
  const db = getDb();
  const webhookUrl = process.env.GHL_WEBHOOK_URL;

  if (!db && !emailConfigured() && !webhookUrl) {
    if (process.env.NODE_ENV === "production") {
      return reply({ ok: false, error: "Online booking isn't available right now." }, 503);
    }
    console.info("[api/book] no backend is configured; logging the request instead:", row);
    return reply({ ok: true, ref: `DEV-${ref.slice(3)}` });
  }

  if (db) {
    const wait = await retryAfter(db, "book", clientIp(request.headers), BOOKING_TIERS);
    if (wait > 0) {
      return reply(
        { ok: false, error: "Too many requests from this connection. Please wait a few minutes." },
        429,
        { "Retry-After": String(wait) },
      );
    }
  }

  const saved = db ? await save(db, row) : null;
  if (saved === "duplicate") return reply({ ok: true, ref });

  const adminUrl = saved ? `${adminBase()}/${saved.id}` : null;
  const [emailed, forwarded] = await Promise.all([
    sendEmail({
      ...newBookingEmail(row, adminUrl),
      to: notifyTo() ?? "",
      replyTo: row.contact_email,
      idempotencyKey: `new-booking/${row.idempotency_key}`,
    }),
    webhookUrl ? forward(webhookUrl, booking, row) : false,
  ]);

  if (db && saved && emailed) {
    const { error } = await db
      .from("bookings")
      .update({ email_sent_at: new Date().toISOString() })
      .eq("id", saved.id);
    if (error) console.error(`[api/book] could not mark ${ref} as emailed`, error.message);
  }

  return saved || emailed || forwarded
    ? reply({ ok: true, ref })
    : reply({ ok: false, error: SEND_FAILED }, 502);
}
