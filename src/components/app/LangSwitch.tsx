"use client";
import { Tr } from "@/components/i18n/Tr";
import { useLearner } from "@/lib/learner/store";
import { setProfile } from "@/lib/learner/state";
import { LANG_OPTIONS, langOf } from "@/lib/i18n";
import { useT } from "@/lib/i18n/useLang";

/** Segmented choice of the explanation language. Saved to the profile (and synced when signed in). */
export function LangSwitch({ size = "md" }: { size?: "sm" | "md" }) {
  const { state, dispatch } = useLearner();
  const t = useT();
  const current = langOf(state.profile.nativeLanguage);
  return (
    <div role="radiogroup" aria-label={t("lang.title")} className="inline-flex flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1">
      {LANG_OPTIONS.map((o) => (
        <button
          key={o.code}
          type="button"
          role="radio"
          aria-checked={current === o.code}
          lang={o.code}
          onClick={() => dispatch((s) => setProfile(s, { nativeLanguage: o.code }))}
          className={`rounded-xl font-bold transition ${size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2.5"} ${current === o.code ? "bg-ink text-paper" : "text-muted hover:bg-surface-2 hover:text-ink"}`}
        >
          <Tr>{o.label}</Tr>
        </button>
      ))}
    </div>
  );
}

/** Compact AZ · RU · EN pills for headers, always visible. */
export function LangPills({ className = "" }: { className?: string }) {
  const { state, dispatch } = useLearner();
  const current = langOf(state.profile.nativeLanguage);
  return (
    <div role="radiogroup" aria-label="Dil / Язык / Language" className={`inline-flex rounded-full bg-surface-2 p-0.5 text-xs font-bold ${className}`}>
      {LANG_OPTIONS.map((o) => (
        <button
          key={o.code}
          type="button"
          role="radio"
          aria-checked={current === o.code}
          aria-label={o.label}
          lang={o.code}
          onClick={() => {
            try {
              localStorage.setItem("structa:lang-picked", "1");
            } catch {}
            dispatch((s) => setProfile(s, { nativeLanguage: o.code }));
          }}
          className={`min-w-9 rounded-full px-2.5 py-1.5 transition ${current === o.code ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
        >
          <Tr>{o.short}</Tr>
        </button>
      ))}
    </div>
  );
}
