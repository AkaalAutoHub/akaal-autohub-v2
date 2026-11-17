import { business } from "./content/business";

type Hours = (typeof business.hours)[number];

/** "09:30" → "9:30 am", "16:00" → "4 pm". */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "9:30 am – 6:30 pm", or "Closed". */
export function formatRange(h: Hours): string {
  return h.open && h.close ? `${formatTime(h.open)} – ${formatTime(h.close)}` : "Closed";
}

/** Saturday's row: the owner wants Saturday opening called out wherever hours appear. */
export const saturday = business.hours.find((h) => h.dayOfWeek.includes("Saturday"));

/** "10 am – 4:30 pm" — for lines like "Open Saturdays, 10 am – 4:30 pm". */
export const saturdayHours = saturday ? formatRange(saturday) : null;
