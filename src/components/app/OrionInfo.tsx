"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n/useLang";
import { ORION } from "@/lib/rewards/orion-rules";

const TX = {
  label: { en: "What is Orion?", az: "Orion nədir?", ru: "Что такое Orion?" },
  title: { en: "Orion points", az: "Orion xalları", ru: "Баллы Orion" },
  what: {
    en: "Loyalty points with no cash value. 1 Orion = 1 AZN off any purchase.",
    az: "Pul dəyəri olmayan sadiqlik xallarıdır. 1 Orion = istənilən alışa 1 AZN endirim.",
    ru: "Бонусные баллы без денежной стоимости. 1 Orion = скидка 1 AZN на любую покупку.",
  },
  limit: {
    en: `Per product: at most ${ORION.maxDiscountAzn} AZN and never more than half the price. 120 AZN → at most 50 off (you pay 70). 30 AZN → at most 15 off.`,
    az: `Hər məhsul üçün: ən çox ${ORION.maxDiscountAzn} AZN və heç vaxt qiymətin yarısından çox deyil. 120 AZN → ən çox 50 endirim (70 ödəyirsiniz). 30 AZN → ən çox 15 endirim.`,
    ru: `На один продукт: не больше ${ORION.maxDiscountAzn} AZN и никогда больше половины цены. 120 AZN → максимум 50 (платите 70). 30 AZN → максимум 15.`,
  },
  earn: {
    en: `How to earn: +1 for a new lesson finished today, +1 for ${ORION.activePlusXp}+ XP in a day (at most ${ORION.dailyCap} a day, ${ORION.monthlyCap} a month), +${ORION.streak7} for every 7-day streak, +${ORION.stage} for every finished stage.`,
    az: `Necə qazanılır: bu gün bitirilən yeni dərs üçün +1, gündə ${ORION.activePlusXp}+ XP üçün +1 (gündə ən çox ${ORION.dailyCap}, ayda ${ORION.monthlyCap}), hər 7 günlük seriya üçün +${ORION.streak7}, hər bitən mərhələ üçün +${ORION.stage}.`,
    ru: `Как заработать: +1 за новый урок сегодня, +1 за ${ORION.activePlusXp}+ XP в день (не больше ${ORION.dailyCap} в день и ${ORION.monthlyCap} в месяц), +${ORION.streak7} за каждую серию в 7 дней, +${ORION.stage} за каждый пройденный этап.`,
  },
} as const;

/** A small "i" button that explains Orion on hover (desktop) or tap (phone). */
export function OrionInfo({ className = "" }: { className?: string }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <span ref={ref} className={`group relative inline-flex align-middle ${className}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-label={TX.label[lang]}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="grid size-5 place-items-center rounded-full border border-line-strong text-[0.7rem] font-bold text-muted transition hover:border-accent hover:text-accent"
      >
        i
      </button>
      {open && (
        <span role="tooltip" className="absolute left-1/2 top-7 z-50 w-72 -translate-x-1/2 rounded-2xl bg-ink p-4 text-left text-sm font-normal leading-relaxed text-paper shadow-xl">
          <b className="block text-base">{TX.title[lang]}</b>
          <span className="mt-1 block">{TX.what[lang]}</span>
          <span className="mt-2 block">{TX.limit[lang]}</span>
          <span className="mt-2 block opacity-80">{TX.earn[lang]}</span>
        </span>
      )}
    </span>
  );
}
