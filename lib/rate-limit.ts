import "server-only";
import { createHash } from "node:crypto";
import type { Db } from "./supabase";

export type Tier = { limit: number; seconds: number };

/** Maple's limits for the booking form: a burst guard plus an hourly cap. */
export const BOOKING_TIERS: ReadonlyArray<Tier> = [
  { limit: 3, seconds: 60 },
  { limit: 8, seconds: 3600 },
];

/**
 * The visitor's address as set by the host (Cloudflare or Vercel), which a
 * visitor can't fake. Null elsewhere, such as local dev, where nothing is limited.
 */
export const clientIp = (headers: Headers): string | null =>
  (
    headers.get("cf-connecting-ip") ??
    headers.get("x-vercel-forwarded-for")?.split(",")[0] ??
    headers.get("x-real-ip")
  )?.trim() || null;

/** Only a salted hash of the address is ever stored. */
const hashIp = (ip: string) =>
  createHash("sha256")
    .update(`${process.env.RATE_LIMIT_SALT ?? "akaal-autohub"}:${ip}`)
    .digest("hex")
    .slice(0, 32);

/**
 * Seconds to wait, or 0 when allowed. Fails open: a real booking must never be
 * lost to a limiter hiccup, and the honeypot is still in front of it.
 */
export async function retryAfter(
  db: Db,
  scope: string,
  ip: string | null,
  tiers: ReadonlyArray<Tier>,
): Promise<number> {
  if (!ip) return 0;
  const key = `${scope}:${hashIp(ip)}`;
  const results = await Promise.all(
    tiers.map((t) =>
      db.rpc("register_rate_hit", {
        p_key: `${key}:${t.seconds}`,
        p_limit: t.limit,
        p_window_seconds: t.seconds,
      }),
    ),
  );
  let wait = 0;
  results.forEach(({ data, error }, i) => {
    if (error) console.error(`[rate-limit] ${scope} check failed`, error.message);
    else if (data === false) wait = Math.max(wait, tiers[i].seconds);
  });
  return wait;
}
