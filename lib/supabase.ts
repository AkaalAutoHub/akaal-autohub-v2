import "server-only";
import { PostgrestClient } from "@supabase/postgrest-js";
import type { BookingInsert, BookingRow } from "./bookings";

/**
 * Maple Auto Studio's database (same owner), over Supabase's REST API with its
 * service-role key. Server only: that key bypasses every access rule. Built per
 * call, because on Workers the environment exists only during a request.
 */

type Database = {
  public: {
    Tables: {
      bookings: {
        Row: BookingRow;
        Insert: BookingInsert;
        Update: Partial<BookingRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      register_rate_hit: {
        Args: { p_key: string; p_limit: number; p_window_seconds: number };
        Returns: boolean;
      };
    };
  };
};

export type Db = PostgrestClient<Database, object, "public">;

const TIMEOUT_MS = 8000;

const timedFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });

function config() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}

/** Null until SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set. */
export function getDb(): Db | null {
  const c = config();
  if (!c) return null;
  return new PostgrestClient<Database, object, "public">(`${c.url}/rest/v1`, {
    headers: { apikey: c.key, Authorization: `Bearer ${c.key}` },
    fetch: timedFetch,
  });
}
