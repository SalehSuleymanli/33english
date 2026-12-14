"use client";

import { Tr } from "@/components/i18n/Tr";
import Link from "next/link";
import { useLearner } from "@/lib/learner/store";
import { nextDay } from "@/lib/learner/state";
import { CURRICULUM, STAGES, TOTAL_DAYS, isFreeDay, FREE_DAYS } from "@/content/curriculum";
import { frameById, frameClass } from "@/content/frames";
import { useEntitlement } from "@/components/app/useEntitlement";
import { useT } from "@/lib/i18n/useLang";

export function CourseView() {
  const { state, hydrated } = useLearner();
  const ent = useEntitlement();
  const t = useT();
  const upNext = hydrated ? nextDay(state, TOTAL_DAYS) : 1;
  const doneCount = Object.values(state.lessons).filter((l) => l.status === "completed").length;

  return (
    <div>
      <h1 className="text-[2rem] font-bold tracking-[-0.02em]">
        <Tr>{"Your 33 days"}</Tr>
      </h1>
      <p className="mt-1 text-ink-2">
        {hydrated ? (
          <>
            {doneCount} <Tr>{"complete."}</Tr>
          </>
        ) : (
          " "
        )}{" "}
        <Tr>{"You can open any day you have access to — the order is a recommendation, not a rule."}</Tr>
      </p>
      {ent && !ent.premium && (
        <p className="mt-3 text-sm text-muted">
          <Tr>{"Days 1–"}</Tr>
          <Tr>{FREE_DAYS}</Tr> <Tr>{"are free."}</Tr>{" "}
          <Link href="/pricing" className="font-bold text-ink underline underline-offset-4">
            <Tr>{"Premium"}</Tr>
          </Link>{" "}
          <Tr>{"unlocks Days"}</Tr> {FREE_DAYS + 1}–33.
        </p>
      )}
      {ent?.devUnlock && (
        <p className="mt-3 rounded-lg bg-warn/10 p-2 text-sm text-warn">
          <Tr>{"Development mode: all days unlocked (DEV_UNLOCK_ALL). This never applies in production."}</Tr>
        </p>
      )}

      <Link href="/intro" className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-sm font-bold" aria-hidden>
          0
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold uppercase tracking-wide text-muted">{t("course.introDay")}</span>
          <span className="block font-bold leading-snug">{t("course.introTitle")}</span>
          <span className="mt-0.5 block text-sm text-ink-2">{t("intro.card")}</span>
        </span>
      </Link>

      <div className="mt-8 flex flex-col gap-10">
        {STAGES.map((st) => (
          <section key={st.id} aria-labelledby={`s-${st.id}`}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 id={`s-${st.id}`} className="text-lg font-bold">
                <Tr>{st.name}</Tr>
              </h2>
              <span className="text-sm text-muted">
                <Tr>{st.days[0] === st.days[1] ? `Day ${st.days[0]}` : `Days ${st.days[0]}–${st.days[1]}`}</Tr>
              </span>
            </div>
            <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {CURRICULUM.filter((c) => c.day >= st.days[0] && c.day <= st.days[1]).map((c) => {
                const rec = state.lessons[c.day];
                const locked = !isFreeDay(c.day) && ent !== null && !ent.premium;
                const status = rec?.status === "completed" ? "done" : rec?.status === "started" ? "started" : c.day === upNext ? "next" : "todo";
                return (
                  <li key={c.day} className={frameClass(c.frame)}>
                    <Link
                      href={`/learn/${c.day}`}
                      className={`relative flex h-full items-start gap-3 rounded-2xl border p-4 transition-colors hover:border-line-strong ${status === "done" ? "border-good/40 bg-good/5" : status === "next" ? "border-f border-2 bg-surface" : "border-line bg-surface"}`}
                    >
                      <span
                        className={`relative grid size-10 shrink-0 place-items-center rounded-xl text-sm font-bold tabular-nums ${status === "done" ? "bg-good text-white dark:text-black" : "bg-f-tint text-f"}`}
                        aria-hidden
                      >
                        {status === "done" ? (
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        ) : (
                          c.day
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold leading-snug">
                          <span className="sr-only">
                            <Tr>{"Day"}</Tr> <Tr>{c.day}</Tr>:{" "}
                          </span>
                          <Tr>{c.title}</Tr>
                        </span>
                        <span className="mt-0.5 block text-sm text-muted">
                          <Tr>{"Day"}</Tr> {c.day} · {c.frame ? <Tr>{frameById(c.frame).name}</Tr> : <Tr>{"Mixed"}</Tr>} · <Tr>{c.minutes}</Tr> <Tr>{"min"}</Tr>
                        </span>
                        {status !== "todo" && (
                          <span
                            className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-bold ${status === "done" ? "bg-good/15 text-good" : status === "started" ? "bg-warn/15 text-warn" : "bg-f-tint text-f"}`}
                          >
                            {status === "done" ? (
                              <>
                                ✓ <Tr>{"Completed"}</Tr>
                                {rec?.bestScore !== undefined ? ` · ${rec.bestScore}%` : ""}
                              </>
                            ) : status === "started" ? (
                              <Tr>{"In progress"}</Tr>
                            ) : (
                              <>
                                → <Tr>{"Up next"}</Tr>
                              </>
                            )}
                          </span>
                        )}
                      </span>
                      {locked && (
                        <span className="mt-1 text-muted" title="Premium" aria-label="Premium">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <rect x="5" y="11" width="14" height="10" rx="2" />
                            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                          </svg>
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
