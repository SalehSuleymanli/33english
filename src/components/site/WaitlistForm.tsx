"use client";
import { useState } from "react";
import { track } from "@/lib/analytics/client";
import { button } from "@/components/ui/styles";
import { useLang } from "@/lib/i18n/useLang";

const TX = {
  done: {
    en: "Done! We'll email you a payment link as soon as payments open.",
    az: "Hazırdır! Ödəniş açılan kimi sizə alış linkini email ilə göndərəcəyik.",
    ru: "Готово! Как только откроется оплата, мы пришлём ссылку на почту.",
  },
  label: {
    en: "Online payment opens in the next few days. Leave your email and we'll send you the payment link first:",
    az: "Onlayn ödəniş bir neçə gün ərzində açılır. Emailinizi yazın, alış linkini ilk sizə göndərək:",
    ru: "Онлайн-оплата откроется в ближайшие дни. Оставьте email — пришлём ссылку на оплату первым:",
  },
  join: { en: "Send me the link", az: "Linki göndərin", ru: "Прислать ссылку" },
  buy: { en: "Buy", az: "Al", ru: "Купить" },
  saving: { en: "Saving…", az: "Saxlanılır…", ru: "Сохраняем…" },
} as const;

/** Collects the email of someone who wants to buy before payments are live. */
export function WaitlistForm({ plan, defaultEmail = "", buyLabel }: { plan: "monthly" | "annual"; defaultEmail?: string; buyLabel?: string }) {
  const lang = useLang();
  const [open, setOpen] = useState(!buyLabel);
  const [email, setEmail] = useState(defaultEmail);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    setError("");
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, plan, lang }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Couldn't save your email. Try again.");
      setState("done");
      track("waitlist");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save your email. Try again.");
      setState("error");
    }
  };
  if (!open)
    return (
      <button type="button" className={`${button("primary")} w-full`} onClick={() => setOpen(true)}>
        {buyLabel}
      </button>
    );
  if (state === "done")
    return (
      <p role="status" className="rounded-2xl bg-good/10 p-4 font-semibold text-good">
        {TX.done[lang]}
      </p>
    );
  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <label htmlFor={`wl-${plan}`} className="text-sm font-semibold">
        {/* payments aren't switched on yet: collect the email instead of faking a checkout */}
        {TX.label[lang]}
      </label>
      <div className="flex flex-col gap-2">
        <input
          id={`wl-${plan}`}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-12 w-full min-w-0 rounded-full border border-line-strong bg-surface px-4 focus:border-accent focus:outline-none"
        />
        <button type="submit" disabled={state === "busy"} className={button("primary")}>
          {state === "busy" ? TX.saving[lang] : TX.join[lang]}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-bad">
          {error}
        </p>
      )}
    </form>
  );
}
