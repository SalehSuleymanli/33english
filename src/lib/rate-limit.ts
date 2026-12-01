import "server-only";
import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";

/** The caller's IP, hashed (we never store raw IPs). */
export function clientKey(req: NextRequest): string {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  return createHash("sha256").update(`33e:${ip}`).digest("hex").slice(0, 32);
}

/**
 * True when the request is allowed. Fails open if the limiter itself is unavailable,
 * so a database hiccup never blocks real users.
 */
export async function allow(admin: SupabaseClient, key: string, windowSeconds: number, max: number): Promise<boolean> {
  const { data, error } = await admin.rpc("rate_hit", { p_key: key, p_window_seconds: windowSeconds, p_max: max });
  if (error) {
    if (!/does not exist|schema cache|Could not find/i.test(error.message)) console.error("[rate-limit]", error.message);
    return true;
  }
  return data !== false;
}
