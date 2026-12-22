"use client";

import { Tr } from "@/components/i18n/Tr";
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
import { OrionInfo } from "@/components/app/OrionInfo";
import { useInAndroidApp } from "@/lib/platform";

type Viewer = {
  signedIn: boolean;
  email?: string;
  userId?: string;
  premium: boolean;
  plan?: string;
  status?: string;
  periodEnd?: string | null;
  cancelAtPeriodEnd?: boolean;
  devUnlock: boolean;
  launch?: boolean;
  /** Test account: every plan costs this much (decided on the server). */
  testPrice?: number;
};

export function BillingView({ viewer }: { viewer: Viewer }) {
  const params = useSearchParams();
  const [plan, setPlan] = useState<"annual" | "monthly">((params.get("plan") as "annual" | "monthly") === "monthly" ? "monthly" : "annual");
  const [msg, setMsg] = useState<string | null>(params.get("failed") ? "The payment didn't go through. No money was taken — you can try again." : null);
  const [busy, setBusy] = useState(false);
  const [useOrion, setUseOrion] = useState(true);
  const configured = isPaymentsConfigured();
  const { snapshot, refresh } = useRewards();
  const lang = useLang();
  const balance = snapshot?.orion?.balance ?? 0;
  const tp = viewer.testPrice;
  const q = tp ? { price: tp, orion: 0, amount: tp } : quote(plan, balance, useOrion);
  const paidOrder = params.get("paid");
  const [confirmed, setConfirmed] = useState(false);
  const inApp = useInAndroidApp();

  // after returning from Epoint, wait for the server to confirm the payment
  useEffect(() => {
    if (!paidOrder || confirmed) return;
    let n = 0;
    const t = setInterval(async () => {
      n++;
      const r = await fetch("/api/entitlement", { cache: "no-store" })
        .then((x) => x.json())
        .catch(() => null);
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
      const r = await fetch("/api/pay/create", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ plan, useOrion, lang }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) throw new Error(j.error ?? "Couldn't open the payment page.");
      window.location.href = j.url;
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Couldn't open the payment page.");
      setBusy(false);
    }
  };

  // Google Play allows no outside payment for digital goods inside the app: show the status only.
  if (inApp)
    return (
      <div className="max-w-2xl">
        <h1 className="text-[2rem] font-bold tracking-[-0.02em]">
          <Tr>{"Subscription"}</Tr>
        </h1>
        <div className={`${card} mt-6 p-5`}>
          <p className="font-bold">{viewer.premium ? <Tr>{"Premium is active on your account."}</Tr> : <Tr>{"Premium can't be bought in the app."}</Tr>}</p>
          {!viewer.premium && (
            <p className="mt-2 text-ink-2">
              <Tr>{"If your account already has Premium, sign in and everything is unlocked here too."}</Tr>
            </p>
          )}
        </div>
      </div>
    );

  return (
    <div className="max-w-2xl">
      <h1 className="text-[2rem] font-bold tracking-[-0.02em]">
        <Tr>{"Subscription"}</Tr>
      </h1>
      {paidOrder && !confirmed && (
        <p role="status" className="mt-4 rounded-xl bg-accent/10 p-3 font-semibold text-accent">
          <Tr>{"Payment received — confirming with the bank. This usually takes a few seconds…"}</Tr>
        </p>
      )}
      {params.get("welcome") && (
        <p role="status" className="mt-4 rounded-xl bg-good/10 p-3 font-semibold text-good">
          <Tr>{"Welcome to Premium! Everything is unlocked."}</Tr>
        </p>
      )}
      {msg && (
        <p role="status" className="mt-4 rounded-xl bg-surface-2 p-3">
          {msg}
        </p>
      )}

      {viewer.launch && !viewer.plan && (
        <p className="mt-4 rounded-2xl bg-accent/10 p-4 font-semibold text-accent">
          <Tr>{"Everything is free until"}</Tr> {LAUNCH_END.en} <Tr>{"— enjoy all 33 days. Premium opens on 16 December."}</Tr>
        </p>
      )}

      <div className="mt-4">
        <OrionCard />
      </div>

      {viewer.devUnlock && (
        <p className="mt-4 rounded-lg bg-warn/10 p-3 text-sm text-warn">
          <Tr>{"Development mode is unlocking all lessons (DEV_UNLOCK_ALL). This is not a subscription and never applies in production."}</Tr>
        </p>
      )}

      {!viewer.signedIn ? (
        <section className={`${card} mt-6 p-6`}>
          <h2 className="font-bold">
            <Tr>{"Sign in to manage your subscription"}</Tr>
          </h2>
          <p className="mt-1 text-ink-2">
            <Tr>{"Premium is linked to your account, so you can use it on any device."}</Tr>
          </p>
          <div className="mt-4 flex gap-2">
            <Link href="/signup" className={button("primary")}>
              <Tr>{"Create account"}</Tr>
            </Link>
            <Link href="/login" className={button("secondary")}>
              <Tr>{"Sign in"}</Tr>
            </Link>
          </div>
        </section>
      ) : viewer.premium && !viewer.devUnlock && viewer.plan ? (
        <section className={`${card} mt-6 p-6`}>
          <p className="text-sm font-bold text-good">
            <Tr>{"Premium is active"}</Tr>
          </p>
          <h2 className="mt-1 text-xl font-bold">{viewer.plan === "annual" ? <Tr>{"Lifetime access"}</Tr> : <Tr>{"Monthly plan"}</Tr>}</h2>
          {viewer.plan !== "annual" && (
            <>
              <p className="mt-1 text-ink-2">
                <Tr>{"Access until"}</Tr>{" "}
                {viewer.periodEnd
                  ? new Date(viewer.periodEnd).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "—"}
                <Tr>{". It doesn't renew by itself — nothing is charged automatically."}</Tr>
              </p>
              {configured && (
                <button type="button" onClick={() => void pay()} disabled={busy} className={`${button("secondary")} mt-5`}>
                  {busy ? <Tr>{"Opening…"}</Tr> : `Add 30 days — ${fmt(q.amount)}`}
                </button>
              )}
            </>
          )}
        </section>
      ) : (
        <section className={`${card} mt-6 p-6`}>
          <h2 className="text-xl font-bold">
            <Tr>{"Premium"}</Tr>
          </h2>
          {viewer.status && viewer.status !== "active" && (
            <p className="mt-1 text-sm text-warn">
              <Tr>{"Your last subscription is"}</Tr> {viewer.status.replace("_", " ")}.{" "}
              {viewer.status === "past_due" ? <Tr>{"Update your payment method to keep access."}</Tr> : ""}
            </p>
          )}
          <ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-ink-2">
            {PREMIUM_FEATURES.map((f) => (
              <li key={f}>
                <Tr>{f}</Tr>
              </li>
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
                <span className="block font-bold">{p === "annual" ? <Tr>{"Lifetime"}</Tr> : <Tr>{"Monthly"}</Tr>}</span>
                <span className="block text-2xl font-bold">{fmt(tp ?? (p === "annual" ? PRICES.annual : PRICES.monthly))}</span>
                <span className="text-sm text-muted">{p === "annual" ? <Tr>{"one payment, forever"}</Tr> : <Tr>{"30 days of access"}</Tr>}</span>
              </button>
            ))}
          </div>
          {configured ? (
            <>
              {balance > 0 && !tp && (
                <label className="mt-5 flex items-center gap-3 rounded-2xl bg-surface-2 p-4">
                  <input type="checkbox" checked={useOrion} onChange={(e) => setUseOrion(e.target.checked)} className="size-5 accent-[var(--accent)]" />
                  <span>
                    <Tr>{"Use my Orion points:"}</Tr> <b>−{fmt(quote(plan, balance, true).orion)}</b>
                    <span className="block text-sm text-muted">
                      <Tr>{"You have"}</Tr> {balance} <Tr>{"Orion. Orion can cover up to half of the price, at most 50 AZN."}</Tr> <OrionInfo />
                    </span>
                  </span>
                </label>
              )}
              <p className="mt-5 text-lg">
                <Tr>{"To pay:"}</Tr> <b className="text-2xl">{fmt(q.amount)}</b>
                {q.orion > 0 && <span className="ml-2 text-muted line-through">{fmt(q.price)}</span>}
              </p>
              <button type="button" onClick={() => void pay()} disabled={busy} className={`${button("primary", "lg")} mt-4 w-full sm:w-auto`}>
                {busy ? <Tr>{"Opening secure payment…"}</Tr> : <Tr>{"Pay securely"}</Tr>}
              </button>
            </>
          ) : (
            <div className="mt-6">
              <WaitlistForm plan={plan} defaultEmail={viewer.email ?? ""} />
            </div>
          )}
          <p className="mt-4 text-xs text-muted">
            <Tr>
              {
                "Card payments are processed securely by Epoint (epoint.az). Visa, Mastercard, Apple Pay and Google Pay. The monthly plan gives 30 days of access and never renews by itself."
              }
            </Tr>
          </p>
        </section>
      )}
    </div>
  );
}
