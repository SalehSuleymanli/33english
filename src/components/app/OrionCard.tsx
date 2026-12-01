"use client";
import { useRewards } from "@/lib/rewards/client";
import { useLang } from "@/lib/i18n/useLang";
import { PRICES, maxOrionDiscount } from "@/lib/pricing";
import { ORION } from "@/lib/rewards/orion-rules";
import { card } from "@/components/ui/styles";

const TX = {
  title: { en: "Orion", az: "Orion", ru: "Orion" },
  unit: { en: "points", az: "xal", ru: "баллов" },
  today: {
    en: (n: number, c: number) => `Today: ${n} of ${c}`,
    az: (n: number, c: number) => `Bu gün: ${n} / ${c}`,
    ru: (n: number, c: number) => `Сегодня: ${n} из ${c}`,
  },
  worth: {
    en: (a: number, p: number) => `Worth ${a} AZN off Lifetime (up to ${p} AZN — half the price).`,
    az: (a: number, p: number) => `Ömürlük plana ${a} AZN endirim (maksimum ${p} AZN — qiymətin yarısı).`,
    ru: (a: number, p: number) => `Это скидка ${a} AZN на Навсегда (максимум ${p} AZN — половина цены).`,
  },
  how: {
    en: "Earn 1 for a lesson and 1 for 120 XP each day (max 2), +3 for every 7-day streak, +5 for each finished stage. 1 Orion = 1 AZN off.",
    az: "Hər gün dərs üçün 1, 120 XP üçün 1 (maks. 2), hər 7 günlük seriya üçün +3, hər bitən mərhələ üçün +5. 1 Orion = 1 AZN endirim.",
    ru: "Каждый день: 1 за урок и 1 за 120 XP (макс. 2), +3 за каждую серию в 7 дней, +5 за каждый пройденный этап. 1 Orion = скидка 1 AZN.",
  },
  signIn: {
    en: "Sign in to collect Orion points — 1 Orion = 1 AZN off Premium.",
    az: "Orion xalı toplamaq üçün daxil olun — 1 Orion = Premium-a 1 AZN endirim.",
    ru: "Войдите, чтобы копить Orion — 1 Orion = скидка 1 AZN на Premium.",
  },
} as const;

/** The learner's Orion balance, as the server counted it. */
export function OrionCard({ compact = false }: { compact?: boolean }) {
  const { snapshot, status } = useRewards();
  const lang = useLang();
  const o = snapshot?.orion;
  if (!o) {
    if (status === "guest") return compact ? null : <p className={`${card} p-5 text-ink-2`}>{TX.signIn[lang]}</p>;
    return null;
  }
  const off = maxOrionDiscount(PRICES.annual, o.balance);
  return (
    <section aria-labelledby="orion" className={`${card} flex items-center gap-4 p-5`}>
      <span
        aria-hidden
        className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#4f7bff] to-[#b57bff] text-lg font-extrabold text-white"
      >
        O
      </span>
      <div className="min-w-0">
        <h2 id="orion" className="font-bold">
          {TX.title[lang]} · <span className="tabular-nums">{o.balance}</span> {TX.unit[lang]}
        </h2>
        <p className="text-sm text-muted">{TX.today[lang](Math.min(o.today, ORION.dailyCap), ORION.dailyCap)}</p>
        {!compact && (
          <>
            <p className="mt-1 text-sm text-ink-2">{TX.worth[lang](off, PRICES.annual * 0.5)}</p>
            <p className="mt-1 text-xs text-muted">{TX.how[lang]}</p>
          </>
        )}
      </div>
    </section>
  );
}
