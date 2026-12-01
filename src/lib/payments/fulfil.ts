import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { extendMonthly, type PlanId } from "./plans";

type Order = { id: string; user_id: string; plan: PlanId; amount: number; orion_used: number; status: string };

/**
 * Marks an order paid (once) and grants access. Safe to call repeatedly: only the
 * call that flips the order from pending to paid grants anything.
 */
export async function fulfilOrder(admin: SupabaseClient, orderId: string, paid: { amount: number; transaction?: string; raw: unknown }): Promise<"granted" | "already" | "mismatch" | "missing" | "error"> {
  const { data: order, error } = await admin.from("payment_orders").select("id, user_id, plan, amount, orion_used, status").eq("id", orderId).maybeSingle<Order>();
  if (error) return "error";
  if (!order) return "missing";
  if (order.status === "paid") return "already";
  if (Math.abs(Number(order.amount) - paid.amount) > 0.009) {
    await admin.from("payment_orders").update({ status: "mismatch", provider_payload: paid.raw }).eq("id", orderId).eq("status", "pending");
    return "mismatch";
  }
  const { data: flipped, error: e1 } = await admin
    .from("payment_orders")
    .update({ status: "paid", paid_at: new Date().toISOString(), provider_transaction: paid.transaction ?? null, provider_payload: paid.raw })
    .eq("id", orderId)
    .eq("status", "pending")
    .select("id");
  if (e1) return "error";
  if (!flipped?.length) return "already";

  const { data: sub } = await admin.from("subscriptions").select("plan, status, current_period_end").eq("user_id", order.user_id).maybeSingle();
  const lifetime = order.plan === "annual" || (sub?.plan === "annual" && sub.status === "active" && !sub.current_period_end);
  const row = {
    user_id: order.user_id,
    provider: "epoint",
    provider_subscription_id: null,
    status: "active",
    plan: lifetime ? "annual" : "monthly",
    current_period_end: lifetime ? null : extendMonthly(sub?.status === "active" ? sub.current_period_end : null),
    cancel_at_period_end: !lifetime,
    updated_at: new Date().toISOString(),
  };
  const { error: e2 } = await admin.from("subscriptions").upsert(row, { onConflict: "user_id" });
  if (e2) {
    console.error("[pay] subscription upsert failed", e2.message);
    return "error";
  }
  if (order.orion_used > 0) {
    const { error: e3 } = await admin
      .from("orion_ledger")
      .upsert({ user_id: order.user_id, kind: "spend", ref: order.id, amount: -order.orion_used, local_date: new Date().toISOString().slice(0, 10), capped: false }, { onConflict: "user_id,kind,ref", ignoreDuplicates: true });
    if (e3) console.error("[pay] orion spend failed", e3.message);
  }
  return "granted";
}
