"use client";
import { Tr } from "@/components/i18n/Tr";
import Link from "next/link";
import { HOME } from "@/content/home";
import { useLang } from "@/lib/i18n/useLang";
import { HeroTransformer } from "@/components/site/HeroTransformer";
import { FRAMES } from "@/content/frames";
import { TrackVisit } from "@/components/site/TrackVisit";
import { LaunchBanner } from "@/components/site/LaunchBanner";

/** The day each frame is taught on. */
const FRAME_DAY: Record<string, number> = { existence: 1, states: 2, actions: 3, modals: 4, possession: 5, passive: 14 };
import { FREE_DAYS } from "@/content/curriculum";
import { button } from "@/components/ui/styles";

const KEY_ROLES = new Set(["there", "be", "aux", "modal", "verb"]);

export default function Home() {
  const lang = useLang();
  const t = HOME[lang];
  return (
    <>
      <TrackVisit />
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-16 text-center sm:px-6 md:pt-24">
        <div className="aurora top-[38%]" aria-hidden />
        <div className="anim-rise relative mx-auto max-w-5xl">
          <p className="text-lg font-semibold text-muted sm:text-xl">{t.kicker}</p>
          <h1 lang={lang} className="mx-auto mt-3 max-w-4xl text-[3rem] leading-[0.98] sm:text-[4.75rem] lg:text-[6rem]">
            {t.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-2 sm:text-xl">
            <Tr>{t.lead}</Tr>
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/learn/1" className={button("primary", "lg")}>
              {t.start}
            </Link>
            <Link href="/method" className={`${button("ghost", "lg")} text-accent`}>
              {t.method}
            </Link>
          </div>
          <LaunchBanner className="mx-auto mt-5" fallback={<p className="text-sm text-muted">{t.noAccount(FREE_DAYS)}</p>} />
        </div>
        <div className="relative mx-auto mt-16 max-w-2xl rounded-[2.25rem] bg-surface/80 p-3 text-left shadow-[0_50px_100px_-30px_rgba(30,40,90,0.35)] backdrop-blur-xl">
          <HeroTransformer />
        </div>
      </section>

      {/* The six frames */}
      <section aria-labelledby="frames" className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-2xl">
            <h2 id="frames" className="text-[2.5rem] font-extrabold leading-[1.02] sm:text-[3.5rem]">
              {t.framesH}
            </h2>
            <p className="mt-3 text-ink-2">{t.framesLead}</p>
          </div>
          <ol className="mt-10 divide-y divide-line border-y border-line">
            {FRAMES.map((f) => (
              <li key={f.id} className={`${f.className} grid gap-2 py-5 sm:grid-cols-[4rem_13rem_1fr] sm:items-baseline sm:gap-6`}>
                <span className="text-f text-sm font-bold tabular-nums">
                  {t.day} {FRAME_DAY[f.id]}
                </span>
                <div>
                  <p className="font-bold">{t.frameNames[f.id] ?? f.name}</p>
                  <p className="text-sm text-muted">{f.pattern}</p>
                </div>
                <p className="specimen text-xl sm:text-2xl">
                  {f.slots.map((s, i) => (
                    <span key={i} className={KEY_ROLES.has(s.role) ? "text-f font-semibold" : ""}>
                      {s.text}
                      {i < f.slots.length - 1 ? " " : "."}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
          <Link href="/method" className={`${button("ghost", "md")} mt-6 -ml-4`}>
            {t.readMethod}
          </Link>
        </div>
      </section>

      {/* A day */}
      <section aria-labelledby="day" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 id="day" className="text-[2.5rem] font-extrabold leading-[1.02] sm:text-[3.5rem]">
              {t.dayH}
            </h2>
            <p className="mt-3 text-ink-2">{t.dayLead}</p>
          </div>
          <ol className="flex flex-col gap-0">
            {t.flow.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3 border-l border-line pb-7 pl-0 last:pb-0">
                <span className="-ml-[1.05rem] grid size-8 place-items-center rounded-full border border-line-strong bg-paper text-sm font-bold">{i + 1}</span>
                <div>
                  <p className="font-bold">{t}</p>
                  <p className="text-ink-2">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Outcomes, honestly */}
      <section aria-labelledby="outcomes" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative grid gap-8 overflow-hidden rounded-[2.25rem] bg-black p-8 text-[#f5f5f7] sm:p-14 md:grid-cols-2">
          <div>
            <h2 id="outcomes" className="text-[2.25rem] font-extrabold leading-[1.02] sm:text-[3rem]">
              {t.outH}
            </h2>
            <ul className="mt-5 flex flex-col gap-3 text-white/85">
              {t.out.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
          <div className="md:border-l md:border-white/15 md:pl-8">
            <h3 className="text-lg font-bold">{t.notH}</h3>
            <p className="mt-3 text-white/70">{t.notP}</p>
          </div>
        </div>
      </section>

      {/* Retention */}
      <section aria-labelledby="stick" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <h2 id="stick" className="max-w-2xl text-[2.5rem] font-extrabold leading-[1.02] sm:text-[3.5rem]">
          {t.stickH}
        </h2>
        <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {t.stick.map(([t, d]) => (
            <div key={t} className="border-t border-line pt-5">
              <dt className="font-bold">{t}</dt>
              <dd className="mt-1 text-ink-2">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glow-card flex flex-col items-start gap-6 rounded-[2.25rem] p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[2.25rem] font-extrabold leading-[1.05] sm:text-[3rem]">{t.ctaH}</h2>
            <p className="mt-2 text-white/90">{t.ctaP}</p>
          </div>
          <Link
            href="/learn/1"
            className="inline-flex h-14 items-center rounded-full bg-white px-8 text-lg font-semibold text-[#1d1d1f] transition hover:bg-white/90"
          >
            {t.ctaB}
          </Link>
        </div>
      </section>
    </>
  );
}
