import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { EPOINT_PRIVATE_KEY, EPOINT_PUBLIC_KEY } from "@/lib/server-env";

/**
 * Epoint (epoint.az) payment gateway.
 * Every request and callback carries `data` (base64 JSON) and
 * `signature` = base64(sha1_raw(private_key + data + private_key)).
 */
const BASE = process.env.EPOINT_BASE_URL ?? "https://epoint.az/api/1";

export const epointConfigured = () => Boolean(EPOINT_PUBLIC_KEY && EPOINT_PRIVATE_KEY);

export function sign(data: string, privateKey = EPOINT_PRIVATE_KEY): string {
  return createHash("sha1").update(privateKey + data + privateKey).digest("base64");
}

export function encode(payload: Record<string, unknown>): { data: string; signature: string } {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64");
  return { data, signature: sign(data) };
}

/** Checks a callback signature in constant time, then decodes the JSON. Returns null if anything is off. */
export function verify(data: string, signature: string, privateKey = EPOINT_PRIVATE_KEY): Record<string, unknown> | null {
  if (!data || !signature || !privateKey) return null;
  const want = Buffer.from(sign(data, privateKey));
  const got = Buffer.from(signature);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

export type CreateResult = { ok: true; redirectUrl: string; transaction?: string } | { ok: false; error: string };

export async function createPayment(p: {
  orderId: string;
  amount: number;
  description: string;
  language: "az" | "en" | "ru";
  successUrl: string;
  errorUrl: string;
}): Promise<CreateResult> {
  const body = encode({
    public_key: EPOINT_PUBLIC_KEY,
    amount: p.amount.toFixed(2),
    currency: "AZN",
    language: p.language,
    order_id: p.orderId,
    description: p.description,
    success_redirect_url: p.successUrl,
    error_redirect_url: p.errorUrl,
  });
  try {
    const res = await fetch(`${BASE}/request`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(body).toString(),
    });
    const j = (await res.json().catch(() => null)) as { status?: string; redirect_url?: string; transaction?: string; message?: string } | null;
    if (j?.status === "success" && j.redirect_url) return { ok: true, redirectUrl: j.redirect_url, transaction: j.transaction };
    console.error("[epoint] request failed", res.status, j);
    return { ok: false, error: j?.message ?? "The payment page couldn't be opened." };
  } catch (e) {
    console.error("[epoint] request error", e);
    return { ok: false, error: "The payment service isn't reachable. Try again in a minute." };
  }
}
