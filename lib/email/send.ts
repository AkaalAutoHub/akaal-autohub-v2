import "server-only";

/** Sends through Resend's HTTP API (no SDK, to keep the Worker small). */

export type Email = { subject: string; text: string; html: string };

const TIMEOUT_MS = 8000;

export const notifyTo = () => process.env.BOOKING_NOTIFY_TO || null;

export const emailConfigured = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.BOOKING_NOTIFY_FROM && notifyTo());

/** True once Resend has accepted the message. Never throws: email is best-effort. */
export async function sendEmail(
  message: Email & { to: string; replyTo: string; idempotencyKey: string },
): Promise<boolean> {
  if (!emailConfigured()) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "content-type": "application/json",
        "Idempotency-Key": message.idempotencyKey,
      },
      body: JSON.stringify({
        from: process.env.BOOKING_NOTIFY_FROM,
        to: message.to,
        reply_to: message.replyTo,
        // A header line: customer text must not carry a line break into it.
        subject: message.subject.replace(/[\r\n]+/g, " "),
        text: message.text,
        html: message.html,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) console.error(`[email] Resend responded ${res.status}`, await res.text().catch(() => ""));
    return res.ok;
  } catch (err) {
    console.error("[email] send failed", err);
    return false;
  }
}
