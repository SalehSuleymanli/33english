"use client";
import { Tr } from "@/components/i18n/Tr";
import Link from "next/link";
import { FREE_FEATURES, PREMIUM_FEATURES, PRICES, fmt } from "@/lib/pricing";
import { isPaymentsConfigured } from "@/lib/env";
import { button } from "@/components/ui/styles";
import { LaunchBanner } from "./LaunchBanner";
import { WaitlistForm } from "./WaitlistForm";
import { useLang } from "@/lib/i18n/useLang";
import { OrionInfo } from "@/components/app/OrionInfo";

const PLANS = [
  {
    id: "monthly" as const,
    price: PRICES.monthly,
    name: { en: "Monthly", az: "Aylıq", ru: "Помесячно" },
    per: { en: "/ 30 days", az: "/ 30 gün", ru: "/ 30 дней" },
    note: {
      en: "30 days cover the whole 33-day course. No automatic renewal.",
      az: "30 gün bütün 33 günlük kursu əhatə edir. Avtomatik yenilənmir.",
      ru: "30 дней хватает на весь 33-дневный курс. Без автопродления.",
    },
  },
  {
    id: "annual" as const,
    price: PRICES.annual,
    name: { en: "Lifetime", az: "Ömürlük", ru: "Навсегда" },
    per: { en: "once", az: "bir dəfə", ru: "один раз" },
    note: {
      en: "Pay once, keep everything — the course, games, Pre-IELTS and future courses.",
      az: "Bir dəfə ödəyin, hər şey sizindir — kurs, oyunlar, Pre-IELTS və gələcək kurslar.",
      ru: "Платите один раз — курс, игры, Pre-IELTS и будущие курсы остаются с вами.",
    },
  },
];
const TX = {
  free: { en: "Free", az: "Pulsuz", ru: "Бесплатно" },
  noCard: { en: "No card needed", az: "Kart lazım deyil", ru: "Карта не нужна" },
  day1: { en: "Start Day 1", az: "1-ci günə başla", ru: "Начать 1-й день" },
  best: { en: "Best value", az: "Ən sərfəli", ru: "Выгоднее всего" },
  all: { en: "Everything in Free", az: "Pulsuz plandakı hər şey", ru: "Всё из бесплатного" },
  get: { en: "Buy {p}", az: "{p} planı al", ru: "Купить: {p}" },
  orionH: { en: "Orion points:", az: "Orion xalları:", ru: "Баллы Orion:" },
  orion: {
    en: "earn Orion by learning and playing — 1 Orion = 1 AZN off, for up to half of any price.",
    az: "öyrənib oynadıqca Orion qazanın — 1 Orion = 1 AZN endirim, istənilən qiymətin yarısına qədər.",
    ru: "зарабатывайте Orion за учёбу и игры — 1 Orion = скидка 1 AZN, до половины любой цены.",
  },
} as const;

export function PricingTable() {
  const live = isPaymentsConfigured();
  const lang = useLang();
  return (
    <div className="flex flex-col gap-6">
      <LaunchBanner />
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="flex flex-col rounded-[var(--radius-card)] bg-surface p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-8">
          <h2 className="text-xl font-bold">{TX.free[lang]}</h2>
          <p className="mt-2 text-[2.25rem] font-extrabold leading-none tracking-[-0.03em]">{fmt(0)}</p>
          <p className="mt-1 text-sm text-muted">{TX.noCard[lang]}</p>
          <ul className="mt-6 flex flex-1 flex-col gap-2.5">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex gap-2">
                <Check /> <Tr>{f}</Tr>
              </li>
            ))}
          </ul>
          <Link href="/learn/1" className={`${button("secondary")} mt-8`}>
            {TX.day1[lang]}
          </Link>
        </section>
        {PLANS.map((p) => (
          <section
            key={p.id}
            className={`flex flex-col rounded-[var(--radius-card)] bg-surface p-6 sm:p-8 ${p.id === "annual" ? "ring-2 ring-accent" : "shadow-[0_1px_2px_rgba(0,0,0,0.04)]"}`}
          >
            <h2 className="flex items-center gap-2 text-xl font-bold">
              {p.name[lang]}
              {p.id === "annual" && <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">{TX.best[lang]}</span>}
            </h2>
            <p className="mt-2 text-[2.25rem] font-extrabold leading-none tracking-[-0.03em]">
              {fmt(p.price)} <span className="text-base font-normal text-muted">{p.per[lang]}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{p.note[lang]}</p>
            <ul className="mt-6 flex flex-1 flex-col gap-2.5">
              <li className="flex gap-2 font-bold">
                <Check /> {TX.all[lang]}
              </li>
              {PREMIUM_FEATURES.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check /> <Tr>{f}</Tr>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              {live ? (
                <Link href={`/billing?plan=${p.id}`} className={`${button("primary")} w-full`}>
                  {TX.get[lang].replace("{p}", p.name[lang])}
                </Link>
              ) : (
                <WaitlistForm plan={p.id} buyLabel={TX.get[lang].replace("{p}", p.name[lang])} />
              )}
            </div>
          </section>
        ))}
      </div>
      <p className="rounded-2xl bg-surface-2 p-4 text-sm text-ink-2">
        <span className="font-bold text-ink">{TX.orionH[lang]}</span> <OrionInfo /> {TX.orion[lang]}
      </p>
    </div>
  );
}

function Check() {
  return (
    <svg
      className="mt-1 shrink-0 text-good"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}
