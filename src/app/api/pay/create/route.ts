import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdminSupabase, getServerSupabase } from "@/lib/supabase/server";
import { createPayment, epointConfigured } from "@/lib/payments/epoint";
import { quote } from "@/lib/payments/plans";
import { isPaymentsConfigured } from "@/lib/env";
import { allow } from "@/lib/rate-limit";
import { roleOf } from "@/lib/classroom/server";

/** Admin-only test payment: 1 AZN, gives the admin 30 days, so the real Epoint flow can be checked cheaply. */
const TEST_AMOUNT = 1;

const Body = z.object({
  plan: z.enum(["monthly", "annual"]),
  useOrion: z.boolean().default(false),
  test: z.boolean().default(false),
  lang: z.enum(["az", "en", "ru"]).default("az"),
});

/** POST /api/pay/create — creates an order and returns the Epoint payment page URL. Prices are decided here, never by the browser. */
export async function POST(req: NextRequest) {
  if (!isPaymentsConfigured() || !epointConfigured()) return NextResponse.json({ error: "Payments aren't open yet." }, { status: 503 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Choose a plan." }, { status: 400 });
  const sb = await getServerSupabase();
  const admin = getAdminSupabase();
  if (!sb || !admin) return NextResponse.json({ error: "Not available right now." }, { status: 503 });
  const { data } = await sb.auth.getUser();
  const user = data.user;
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  if (!(await allow(admin, `pay:${user.id}`, 3600, 10)))
    return NextResponse.json({ error: "Too many payment attempts. Try again in an hour." }, { status: 429 });
  const { useOrion, lang, test } = parsed.data;
  if (test && (await roleOf(admin, user.id)) !== "admin") return NextResponse.json({ error: "Not available." }, { status: 403 });
  const plan = test ? "monthly" : parsed.data.plan;

  // Orion available = ledger balance minus points held by unpaid orders from the last hour
  let balance = 0;
  if (useOrion && !test) {
    const [{ data: rows }, { data: held }] = await Promise.all([
      admin.from("orion_ledger").select("amount").eq("user_id", user.id),
      admin
        .from("payment_orders")
        .select("orion_used")
        .eq("user_id", user.id)
        .eq("status", "pending")
        .gt("created_at", new Date(Date.now() - 3_600_000).toISOString()),
    ]);
    balance = (rows ?? []).reduce((n, r) => n + Number(r.amount), 0) - (held ?? []).reduce((n, r) => n + Number(r.orion_used), 0);
  }
  const q = test ? { price: TEST_AMOUNT, orion: 0, amount: TEST_AMOUNT } : quote(plan, Math.max(0, balance), useOrion);

  const { data: order, error } = await admin
    .from("payment_orders")
    .insert({ user_id: user.id, plan, price: q.price, orion_used: q.orion, amount: q.amount, status: "pending" })
    .select("id")
    .single();
  if (error || !order) {
    console.error("[pay] order insert failed", error?.message);
    return NextResponse.json({ error: "Couldn't start the payment. Try again." }, { status: 500 });
  }

  const origin = new URL(req.url).origin;
  const r = await createPayment({
    orderId: order.id,
    amount: q.amount,
    description: test ? "33English — test payment" : plan === "annual" ? "33English Premium — lifetime" : "33English Premium — 30 days",
    language: lang,
    successUrl: `${origin}/billing?paid=${order.id}`,
    errorUrl: `${origin}/billing?failed=1`,
  });
  if (!r.ok) {
    await admin.from("payment_orders").update({ status: "failed" }).eq("id", order.id);
    return NextResponse.json({ error: r.error }, { status: 502 });
  }
  if (r.transaction) await admin.from("payment_orders").update({ provider_transaction: r.transaction }).eq("id", order.id);
  return NextResponse.json({ url: r.redirectUrl });
}
