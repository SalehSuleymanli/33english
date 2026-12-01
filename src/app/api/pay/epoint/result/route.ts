import { NextResponse, type NextRequest } from "next/server";
import { getAdminSupabase } from "@/lib/supabase/server";
import { verify } from "@/lib/payments/epoint";
import { fulfilOrder } from "@/lib/payments/fulfil";

/**
 * POST /api/pay/epoint/result — Epoint's server-to-server callback ("result URL").
 * Access is granted only here, and only for a correctly signed success message
 * whose amount matches the order. The browser redirect never grants anything.
 */
export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  const data = String(form?.get("data") ?? "");
  const signature = String(form?.get("signature") ?? "");
  const payload = verify(data, signature);
  if (!payload) return new NextResponse("bad signature", { status: 400 });
  const admin = getAdminSupabase();
  if (!admin) return new NextResponse("unavailable", { status: 503 });

  const orderId = String(payload.order_id ?? "");
  const status = String(payload.status ?? "");
  await admin.from("payment_events").upsert(
    { id: `epoint:${payload.transaction ?? orderId}:${status}`, provider: "epoint", type: status || "unknown", payload },
    { onConflict: "id", ignoreDuplicates: true },
  );
  if (!/^[0-9a-f-]{36}$/i.test(orderId)) return new NextResponse("ok");
  if (status !== "success") {
    await admin.from("payment_orders").update({ status: "failed", provider_payload: payload }).eq("id", orderId).eq("status", "pending");
    return new NextResponse("ok");
  }
  const result = await fulfilOrder(admin, orderId, { amount: Number(payload.amount ?? NaN), transaction: payload.transaction ? String(payload.transaction) : undefined, raw: payload });
  if (result === "error") return new NextResponse("retry", { status: 500 });
  return new NextResponse("ok");
}
