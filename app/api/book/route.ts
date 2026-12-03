import { bookingRef, bookingRequestSchema, type BookingResponse } from "@/lib/booking";
import { business } from "@/lib/content/business";

/**
 * POST /api/book — validates a booking request and forwards it to the
 * GoHighLevel inbound webhook (GHL_WEBHOOK_URL, server-only). The URL never
 * reaches the client; the client only ever sees { ok, ref } or { ok, error }.
 */

const UPSTREAM_TIMEOUT_MS = 8000;
const SEND_FAILED = "We couldn't send your request.";

const reply = (body: BookingResponse, status = 200) => Response.json(body, { status });

const honeypotFilled = (body: unknown) =>
  typeof body === "object" &&
  body !== null &&
  "website" in body &&
  typeof body.website === "string" &&
  body.website.trim() !== "";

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

  const { vehicleYear, vehicleMake, vehicleModel, vehicleNotes, idempotencyKey, ...booking } =
    parsed.data;
  const ref = bookingRef(idempotencyKey);
  const payload = {
    ref,
    idempotencyKey,
    source: `${business.domain}/book`,
    submittedAt: new Date().toISOString(),
    name: booking.name,
    phone: booking.phone,
    email: booking.email,
    // One line for the CRM contact card, plus the parts for field mapping.
    vehicle: `${vehicleYear} ${vehicleMake} ${vehicleModel}`,
    vehicleYear,
    vehicleMake,
    vehicleModel,
    vehicleNotes: vehicleNotes || null,
    service: booking.service,
    preferredDate: booking.preferredDate,
    preferredTimeWindow: booking.preferredTimeWindow,
    message: booking.notes,
    smsConsent: true,
  };

  const webhookUrl = process.env.GHL_WEBHOOK_URL;
  if (!webhookUrl) {
    if (process.env.NODE_ENV === "production") {
      return reply({ ok: false, error: "Online booking isn't available right now." }, 503);
    }
    console.info("[api/book] GHL_WEBHOOK_URL is not set; logging the request instead:", payload);
    return reply({ ok: true, ref: `DEV-${ref.slice(3)}` });
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!upstream.ok) {
      console.error(`[api/book] webhook responded ${upstream.status} for ${ref}`);
      // The CRM failing is a gateway problem, not the visitor's: never pass its 4xx
      // through, or a misconfigured webhook would read as "you are unauthorized".
      return reply({ ok: false, error: SEND_FAILED }, 502);
    }
    return reply({ ok: true, ref });
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    console.error(`[api/book] webhook ${timedOut ? "timed out" : "failed"} for ${ref}`, err);
    return reply({ ok: false, error: SEND_FAILED }, timedOut ? 504 : 502);
  }
}
