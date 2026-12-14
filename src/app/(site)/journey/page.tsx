import { Tr } from "@/components/i18n/Tr";
import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/PageIntro";
import { STAGES, FREE_DAYS } from "@/content/curriculum";
import { button } from "@/components/ui/styles";

export const metadata: Metadata = {
  title: "How the 33 days work",
  description: "Stages, daily lessons, review and what happens if you miss a day.",
};

export default function JourneyPage() {
  return (
    <>
      <PageIntro title="How the 33-day journey works">
        <p>
          <Tr>{"One lesson a day, each about 20–30 minutes, in five stages. Every day builds on the ones before it — and you can go at your own pace."}</Tr>
        </p>
      </PageIntro>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <ol className="relative grid gap-0 border-l-2 border-line pl-6 sm:pl-8">
          {STAGES.map((s) => (
            <li key={s.id} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[2.05rem] top-1 size-3.5 rounded-full border-2 border-ink bg-paper sm:-left-[2.55rem]" aria-hidden />
              <p className="text-sm font-bold text-muted">
                <Tr>{s.days[0] === s.days[1] ? `Day ${s.days[0]}` : `Days ${s.days[0]}–${s.days[1]}`}</Tr>
              </p>
              <h2 className="text-xl font-bold">
                <Tr>{s.name}</Tr>
              </h2>
              <p className="mt-1 max-w-xl text-ink-2">
                <Tr>{s.summary}</Tr>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-bold">
            <Tr>{"Your daily routine"}</Tr>
          </h2>
          <p className="mt-2 text-ink-2">
            <Tr>{"Open Today. If you have reviews due, start there — it takes a few minutes. Then continue to your next lesson. That's it."}</Tr>
          </p>
        </div>
        <div>
          <h2 className="text-lg font-bold">
            <Tr>{"Missing a day is fine"}</Tr>
          </h2>
          <p className="mt-2 text-ink-2">
            <Tr>
              {
                "Nothing resets. The course waits for you, and your review queue keeps the right things ready. Streaks are optional — turn them off in settings if they don't help you."
              }
            </Tr>
          </p>
        </div>
        <div>
          <h2 className="text-lg font-bold">
            <Tr>{"Start where you are"}</Tr>
          </h2>
          <p className="mt-2 text-ink-2">
            <Tr>{"A short placement check suggests where to begin. It's a quick estimate, not an official level test. You can always go back to any day."}</Tr>
          </p>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-bold">
            <Tr>{"Free and premium"}</Tr>
          </h2>
          <p className="mt-2 max-w-2xl text-ink-2">
            <Tr>{"Days 1–"}</Tr>
            <Tr>{FREE_DAYS}</Tr>{" "}
            <Tr>
              {
                "— the five core structures and the first linking structures — are free, along with the Sentence Lab, review and your word collection. Premium unlocks Days"
              }
            </Tr>{" "}
            {FREE_DAYS + 1}
            <Tr>{"–33 and extra real-life scenarios."}</Tr>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/learn/1" className={button("primary")}>
              <Tr>{"Start Day 1"}</Tr>
            </Link>
            <Link href="/pricing" className={button("secondary")}>
              <Tr>{"See pricing"}</Tr>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
