"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { isPaymentsConfigured } from "@/lib/env";
import { PRICES, PREMIUM_FEATURES, fmt } from "@/lib/pricing";
import { quote } from "@/lib/payments/plans";
import { useRewards } from "@/lib/rewards/client";
import { useLang } from "@/lib/i18n/useLang";
import { button, card } from "@/components/ui/styles";
import { WaitlistForm } from "@/components/site/WaitlistForm";
import { LAUNCH_END } from "@/lib/launch";
import { OrionCard } from "@/components/app/OrionCard";

type Viewer = { signedIn: boolean; email?: string; userId?: string; premium: boolean; plan?: string; status?: string; periodEnd?: string | null; cancelAtPeriodEnd?: boolean; devUnlock: boolean; launch?: boolean };

export function BillingView({ viewer }: { viewer: Viewer }) {
  const params = useSearchParams();
  const [plan, setPlan] = useState<"annual" | "monthly">((params.get("plan") as "annual" | "monthly") === "monthly" ? "monthly" : "annual");
  const [msg, setMsg] = useState<string | null>(
    params.get("failed") ? "The payment didn't go through. No money was taken — you can try again." : null,
  );
  const [busy, setBusy] = useState(false);
  const [useOrion, setUseOrion] = useState(true);
  const configured = isPaymentsConfigured();
  const { snapshot, refresh } = useRewards();
  const lang = useLang();
  const balance = snapshot?.orion?.balance ?? 0;
  const q = quote(plan, balance, useOrion);
  const paidOrder = params.get("paid");
  const [confirmed, setConfirmed] = useState(false);

  // after returning from Epoint, wait for the server to confirm the payment
  useEffect(() => {
    if (!paidOrder || confirmed) return;
    let n = 0;
    const t = setInterval(async () => {
      n++;
      const r = await fetch("/api/entitlement", { cache: "no-store" }).then((x) => x.json()).catch(() => null);
      if (r?.plan && r?.status === "active") {
        clearInterval(t);
        setConfirmed(true);
        refresh();
        window.location.replace("/billing?welcome=1");
      }
      if (n > 30) clearInterval(t);
    }, 2000);
    return () => clearInterval(t);
  }, [paidOrder, confirmed, refresh]);

  const pay = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/pay/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ plan, useOrion, lang }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) throw new Error(j.error ?? "Couldn't open the payment page.");
      window.location.href = j.url;
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Couldn't open the payment page.");
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-[2rem] font-bold tracking-[-0.02em]">Subscription</h1>
      {paidOrder && !confirmed && (
        <p role="status" className="mt-4 rounded-xl bg-accent/10 p-3 font-semibold text-accent">
          Payment received — confirming with the bank. This usually takes a few seconds…
        </p>
      )}
      {params.get("welcome") && (
        <p role="status" className="mt-4 rounded-xl bg-good/10 p-3 font-semibold text-good">
          Welcome to Premium! Everything is unlocked.
        </p>
      )}
      {msg && (
        <p role="status" className="mt-4 rounded-xl bg-surface-2 p-3">
          {msg}
        </p>
      )}

      {viewer.launch && !viewer.plan && (
        <p className="mt-4 rounded-2xl bg-accent/10 p-4 font-semibold text-accent">Everything is free until {LAUNCH_END.en} — enjoy all 33 days. Premium opens on 16 December.</p>
      )}

      <div className="mt-4">
        <OrionCard />
      </div>

      {viewer.devUnlock && <p className="mt-4 rounded-lg bg-warn/10 p-3 text-sm text-warn">Development mode is unlocking all lessons (DEV_UNLOCK_ALL). This is not a subscription and never applies in production.</p>}

      {!viewer.signedIn ? (
        <section className={`${card} mt-6 p-6`}>
          <h2 className="font-bold">Sign in to manage your subscription</h2>
          <p className="mt-1 text-ink-2">Premium is linked to your account, so you can use it on any device.</p>
          <div className="mt-4 flex gap-2">
            <Link href="/signup" className={button("primary")}>
              Create account
            </Link>
            <Link href="/login" className={button("secondary")}>
              Sign in
            </Link>
          </div>
        </section>
      ) : viewer.premium && !viewer.devUnlock && viewer.plan ? (
        <section className={`${card} mt-6 p-6`}>
          <p className="text-sm font-bold text-good">Premium is active</p>
          <h2 className="mt-1 text-xl font-bold">{viewer.plan === "annual" ? "Lifetime access" : "Monthly plan"}</h2>
          {viewer.plan !== "annual" && (
            <>
              <p className="mt-1 text-ink-2">
                Access until {viewer.periodEnd ? new Date(viewer.periodEnd).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "—"}. It doesn&apos;t renew by
                itself — nothing is charged automatically.
              </p>
              {configured && (
                <button type="button" onClick={pay} disabled={busy} className={`${button("secondary")} mt-5`}>
                  {busy ? "Opening…" : `Add 30 days — ${fmt(q.amount)}`}
                </button>
              )}
            </>
          )}
        </section>
      ) : (
        <section className={`${card} mt-6 p-6`}>
          <h2 className="text-xl font-bold">Premium</h2>
          {viewer.status && viewer.status !== "active" && (
            <p className="mt-1 text-sm text-warn">
              Your last subscription is {viewer.status.replace("_", " ")}.{" "}
              {viewer.status === "past_due" ? "Update your payment method to keep access." : ""}
            </p>
          )}
          <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-ink-2">
            {PREMIUM_FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div role="radiogroup" aria-label="Plan" className="mt-6 grid gap-2 sm:grid-cols-2">
            {(["annual", "monthly"] as const).map((p) => (
              <button
                key={p}
                role="radio"
                aria-checked={plan === p}
                onClick={() => setPlan(p)}
                className={`rounded-2xl border-2 p-4 text-left ${plan === p ? "border-ink" : "border-line-strong"}`}
              >
                <span className="block font-bold">{p === "annual" ? "Lifetime" : "Monthly"}</span>
                <span className="block text-2xl font-bold">{fmt(p === "annual" ? PRICES.annual : PRICES.monthly)}</span>
                <span className="text-sm text-muted">{p === "annual" ? "one payment, forever" : "30 days of access"}</span>
              </button>
            ))}
          </div>
          {configured ? (
            <>
              {balance > 0 && (
                <label className="mt-5 flex items-center gap-3 rounded-2xl bg-surface-2 p-4">
                  <input type="checkbox" checked={useOrion} onChange={(e) => setUseOrion(e.target.checked)} className="size-5 accent-[var(--accent)]" />
                  <span>
                    Use my Orion points: <b>−{fmt(quote(plan, balance, true).orion)}</b>
                    <span className="block text-sm text-muted">You have {balance} Orion. Up to half of the price can be paid with Orion.</span>
                  </span>
                </label>
              )}
              <p className="mt-5 text-lg">
                To pay: <b className="text-2xl">{fmt(q.amount)}</b>
                {q.orion > 0 && <span className="ml-2 text-muted line-through">{fmt(q.price)}</span>}
              </p>
              <button type="button" onClick={pay} disabled={busy} className={`${button("primary", "lg")} mt-4 w-full sm:w-auto`}>
                {busy ? "Opening secure payment…" : "Pay securely"}
              </button>
            </>
          ) : (
            <div className="mt-6">
              <WaitlistForm plan={plan} defaultEmail={viewer.email ?? ""} />
            </div>
          )}
          <p className="mt-4 text-xs text-muted">
            Card payments are processed securely by Epoint (epoint.az). Visa, Mastercard, Apple Pay and Google Pay. The monthly plan gives 30 days of access and never
            renews by itself.
          </p>
        </section>
      )}
    </div>
  );
}
