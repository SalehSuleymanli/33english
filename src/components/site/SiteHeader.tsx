"use client";
import { Tr } from "@/components/i18n/Tr";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { button } from "@/components/ui/styles";
import { useLearner } from "@/lib/learner/store";
import { setProfile } from "@/lib/learner/state";
import { LANG_OPTIONS, langOf, type Lang } from "@/lib/i18n";

const NAV_ITEMS: { href: string; label: Record<Lang, string> }[] = [
  { href: "/method", label: { en: "Method", az: "Metod", ru: "Метод" } },
  { href: "/journey", label: { en: "The 33 days", az: "33 gün", ru: "33 дня" } },
  { href: "/curriculum", label: { en: "Curriculum", az: "Proqram", ru: "Программа" } },
  { href: "/lab", label: { en: "Sentence Lab", az: "Cümlə laboratoriyası", ru: "Лаборатория" } },
  { href: "/pricing", label: { en: "Pricing", az: "Qiymətlər", ru: "Цены" } },
  { href: "/faq", label: { en: "FAQ", az: "Suallar", ru: "Вопросы" } },
];
const COPY = {
  signIn: { en: "Sign in", az: "Daxil ol", ru: "Войти" },
  cont: { en: "Continue learning", az: "Davam et", ru: "Продолжить" },
  start: { en: "Start free", az: "Pulsuz başla", ru: "Начать бесплатно" },
};
const PICKED = "structa:lang-picked";

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { user, state, hydrated, dispatch } = useLearner();
  const started = hydrated && (Object.keys(state.lessons).length > 0 || state.profile.onboarded);
  const lang = langOf(state.profile.nativeLanguage);
  const NAV = NAV_ITEMS.map((n) => ({ href: n.href, label: n.label[lang] }));
  const choose = (code: Lang) => {
    try {
      localStorage.setItem(PICKED, "1");
    } catch {}
    dispatch((s) => setProfile(s, { nativeLanguage: code }));
  };
  // First visit: Azerbaijani by default; a Russian-language browser starts in Russian until the visitor picks.
  useEffect(() => {
    if (!hydrated || state.profile.nativeLanguage) return;
    try {
      if (localStorage.getItem(PICKED)) return;
      localStorage.setItem(PICKED, "1");
    } catch {
      return;
    }
    const nav = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase();
    const code = nav.startsWith("ru") ? "ru" : null;
    if (code) dispatch((s) => setProfile(s, { nativeLanguage: code }));
  }, [hydrated, state.profile.nativeLanguage, dispatch]);
  return (
    <header className="glass sticky top-0 z-40 border-b border-line/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="33English home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path === n.href ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-[0.95rem] ${path === n.href ? "bg-surface-2 text-ink font-bold" : "text-muted hover:text-ink"}`}
            >
              <Tr>{n.label}</Tr>
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <div role="radiogroup" aria-label="Language" className="mr-1 hidden sm:inline-flex rounded-full bg-surface-2 p-0.5 text-xs font-bold">
            {LANG_OPTIONS.map((o) => (
              <button
                key={o.code}
                type="button"
                role="radio"
                aria-checked={lang === o.code}
                aria-label={o.label}
                onClick={() => choose(o.code)}
                className={`rounded-full px-2 py-1 transition ${lang === o.code ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
              >
                <Tr>{o.short}</Tr>
              </button>
            ))}
          </div>
          <ThemeToggle />
          {!user && (
            <span className="hidden sm:block">
              <Link href="/login" className={button("ghost", "sm")}>
                {COPY.signIn[lang]}
              </Link>
            </span>
          )}
          <Link href={started || user ? "/today" : "/learn/1"} className={button("primary", "sm")}>
            {started || user ? COPY.cont[lang] : COPY.start[lang]}
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full hover:bg-surface-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper px-4 pb-4 lg:hidden">
          <div className="pt-3 sm:hidden">
            <div role="radiogroup" aria-label="Language (menu)" className="mr-1 inline-flex rounded-full bg-surface-2 p-0.5 text-xs font-bold">
              {LANG_OPTIONS.map((o) => (
                <button
                  key={o.code}
                  type="button"
                  role="radio"
                  aria-checked={lang === o.code}
                  aria-label={o.label}
                  onClick={() => choose(o.code)}
                  className={`rounded-full px-2 py-1 transition ${lang === o.code ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
                >
                  <Tr>{o.short}</Tr>
                </button>
              ))}
            </div>
          </div>
          <ul className="flex flex-col py-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg hover:bg-surface-2">
                  <Tr>{n.label}</Tr>
                </Link>
              </li>
            ))}
            {!user && (
              <li>
                <Link href="/login" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg hover:bg-surface-2">
                  {COPY.signIn[lang]}
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
