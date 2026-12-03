import { formatPhone } from "../booking";
import { formatDay, serviceLabel, timeWindowLabel, vehicleLabel, type BookingInsert } from "../bookings";
import { business } from "../content/business";
import type { Email } from "./send";

/**
 * The shop's new-booking email, Maple's layout in Akaal's red and black.
 * Confirm and decline emails to the customer are sent by Maple's admin.
 * Email clients can't read CSS variables, so colours are spelled out.
 */

const BLACK = "#0c0c0d";
const RED = "#d3161d";
const RED_ON_BLACK = "#ff3a40";
const INK = "#121214";
const GREY = "#636369";
const RULE = "#dfdfe2";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";
const MONO = "ui-monospace,Menlo,monospace";

const { name: shop } = business;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const row = (label: string, value: string) =>
  `<tr><td style="padding:8px 16px 8px 0;color:${GREY};font-family:${MONO};font-size:11px;letter-spacing:0.16em;text-transform:uppercase;vertical-align:top;white-space:nowrap;">${esc(label)}</td><td style="padding:8px 0;color:${INK};font-family:${SANS};font-size:14px;line-height:1.5;vertical-align:top;">${esc(value)}</td></tr>`;

const table = (rows: ReadonlyArray<readonly [string, string]>) =>
  `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;">${rows.map(([l, v]) => row(l, v)).join("")}</table>`;

const button = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;padding:12px 28px;background:${RED};color:#ffffff;text-decoration:none;border-radius:4px;font-size:14px;font-weight:500;">${esc(label)}</a>`;

const page = (eyebrow: string, title: string, reference: string, body: string) =>
  `<!doctype html><html><body style="margin:0;padding:32px 16px;background:#f5f5f6;font-family:${SANS};color:${INK};"><div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid ${RULE};border-radius:6px;overflow:hidden;"><div style="padding:24px 28px;background:${BLACK};color:#f5f3f2;"><div style="font-family:${MONO};font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:${RED_ON_BLACK};margin-bottom:8px;">${esc(eyebrow)}</div><div style="font-size:22px;font-weight:300;letter-spacing:-0.015em;line-height:1.2;">${esc(title)}</div><div style="margin-top:12px;font-family:${MONO};font-size:12px;color:#b9b7b8;">REF ${esc(reference)}</div></div><div style="padding:24px 28px;">${body}</div></div></body></html>`;

/** To the shop, when a booking request comes in. */
export function newBookingEmail(b: BookingInsert, adminUrl: string | null): Email {
  const rows: Array<readonly [string, string]> = [
    ["Service", serviceLabel(b.service)],
    ["Date", formatDay(b.preferred_date)],
    ["Window", timeWindowLabel(b.preferred_time_window)],
    ["Vehicle", vehicleLabel(b)],
    ...(b.vehicle_notes ? [["Trim", b.vehicle_notes] as const] : []),
    ["Customer", b.contact_name],
    ["Phone", formatPhone(b.contact_phone)],
    ["Email", b.contact_email],
    ...(b.notes ? [["Notes", b.notes] as const] : []),
  ];
  // Without a link the booking isn't in the database: this email is the only copy.
  const footer = adminUrl
    ? `Open in admin: ${adminUrl}`
    : "This booking could not be saved to the admin page or the app, so this email is the only copy.";
  return {
    subject: `[${shop} ${b.reference}] ${serviceLabel(b.service)} · ${b.contact_name} · ${vehicleLabel(b)}`,
    text: [
      `New booking request ${b.reference}`,
      "",
      ...rows.map(([l, v]) => `${l}: ${v}`),
      "",
      footer,
      "Reply to this email to answer the customer.",
    ].join("\n"),
    html: page(
      `New ${shop} booking`,
      `${serviceLabel(b.service)} · ${b.contact_name}`,
      b.reference,
      `${table(rows)}<div style="margin-top:24px;padding-top:20px;border-top:1px solid ${RULE};text-align:center;">${
        adminUrl ? button(adminUrl, "Open in admin") : `<strong style="color:${RED};font-size:14px;">${esc(footer)}</strong>`
      }</div><div style="margin-top:16px;font-size:12px;color:${GREY};text-align:center;">Reply to this email to answer the customer.</div>`,
    ),
  };
}
