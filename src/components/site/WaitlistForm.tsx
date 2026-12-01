"use client";
import { useState } from "react";
import { track } from "@/lib/analytics/client";
import { button } from "@/components/ui/styles";
import { useLang } from "@/lib/i18n/useLang";

const TX = {
  done: {
    en: "You're on the list. We'll email you when Premium opens on 16 December.",
    az: "Siyahıdasınız. Premium 16 dekabrda açılanda sizə email göndərəcəyik.",
    ru: "Вы в списке. Мы напишем, когда Premium откроется 16 декабря.",
  },
  label: {
    en: "Premium opens on 16 December. Get an email when it does:",
    az: "Premium 16 dekabrda açılır. Açılanda email alın:",
    ru: "Premium откроется 16 декабря. Получите письмо, когда это случится:",
  },
  join: { en: "Join the list", az: "Siyahıya yazıl", ru: "Записаться" },
  saving: { en: "Saving…", az: "Saxlanılır…", ru: "Сохраняем…" },
} as const;

/** Collects the email of someone who wants to buy before payments are live. */
export function WaitlistForm({ plan, defaultEmail = "" }: { plan: "monthly" | "annual"; defaultEmail?: string }) {
  const lang = useLang();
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
  if (state === "done")
    return (
      <p role="status" className="rounded-2xl bg-good/10 p-4 font-semibold text-good">
        {TX.done[lang]}
      </p>
    );
  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <label htmlFor={`wl-${plan}`} className="text-sm font-semibold">
        {TX.label[lang]}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={`wl-${plan}`}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-12 flex-1 rounded-full border border-line-strong bg-surface px-4 focus:border-accent focus:outline-none"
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
