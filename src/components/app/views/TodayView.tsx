"use client";

import { Tr } from "@/components/i18n/Tr";
import Link from "next/link";
import { OrionCard } from "@/components/app/OrionCard";
import { LaunchBanner, useLaunchOpen } from "@/components/site/LaunchBanner";
import { useLang } from "@/lib/i18n/useLang";
import type { Lang } from "@/lib/i18n";
import { useLearner } from "@/lib/learner/store";
import { completedDays, dayKey, inProgressLesson, nextDay, streak } from "@/lib/learner/state";
import { buildQueue, nextDue } from "@/engine/srs";
import { summaryByDay, TOTAL_DAYS, isFreeDay } from "@/content/curriculum";
import { button, card } from "@/components/ui/styles";
import { isSupabaseConfigured } from "@/lib/env";
import { useRewards } from "@/lib/rewards/client";
import { StatusCard } from "@/components/rewards/StatusCard";
import { Challenges } from "@/components/rewards/Challenges";
import { BadgeMedal } from "@/components/rewards/BadgeMedal";
import { badgeById, BADGES } from "@/lib/game/rewards";
import { SPEAKING } from "@/content/speaking";
import { FRAMES } from "@/content/frames";
import { STAGES } from "@/content/curriculum";
import { hashString } from "@/lib/game/rng";
import { Rings } from "@/components/ui/Rings";
import { IconGrid, IconMic, IconPractice, IconSword } from "@/components/app/icons";

const TX = {
  morning: { en: "Good morning", az: "Sabahınız xeyir", ru: "Доброе утро" },
  afternoon: {
    en: "Good afternoon",
    az: "Günortanız xeyir",
    ru: "Добрый день",
  },
  evening: { en: "Good evening", az: "Axşamınız xeyir", ru: "Добрый вечер" },
  welcome: {
    en: "Welcome to 33English. Your first lesson is ready.",
    az: "33English-ə xoş gəldiniz. İlk dərsiniz hazırdır.",
    ru: "Добро пожаловать в 33English. Первый урок готов.",
  },
  daysDone: {
    en: (d: number, t: number) => `${d} of ${t} days complete.`,
    az: (d: number, t: number) => `${t} gündən ${d}-i tamamlanıb.`,
    ru: (d: number, t: number) => `Пройдено ${d} из ${t} дней.`,
  },
  rings: { en: "Today's progress", az: "Bu günün irəliləyişi", ru: "Прогресс за сегодня" },
  goalHint: { en: "answers today", az: "bu gün verilən cavab", ru: "ответов сегодня" },
  courseHint: { en: "days finished", az: "bitirilmiş gün", ru: "дней пройдено" },
  weekHint: { en: "days you studied", az: "öyrəndiyiniz gün", ru: "дней с занятиями" },
  goal: { en: "Daily goal", az: "Gündəlik hədəf", ru: "Цель дня" },
  course: { en: "Course", az: "Kurs", ru: "Курс" },
  week: { en: "This week", az: "Bu həftə", ru: "Эта неделя" },
  resumeKick: {
    en: "Continue where you left off",
    az: "Qaldığınız yerdən davam edin",
    ru: "Продолжите с того места",
  },
  nextKick: {
    en: "Your next lesson",
    az: "Növbəti dərsiniz",
    ru: "Ваш следующий урок",
  },
  day: { en: "Day", az: "Gün", ru: "День" },
  of: { en: "of", az: "/", ru: "из" },
  min: { en: "min", az: "dəq", ru: "мин" },
  resume: { en: "Resume lesson", az: "Dərsə davam et", ru: "Продолжить урок" },
  start: {
    en: (d: number) => `Start Day ${d}`,
    az: (d: number) => `Gün ${d}: başla`,
    ru: (d: number) => `Начать день ${d}`,
  },
  allDone: {
    en: "You've completed all 33 days.",
    az: "33 günün hamısını bitirdiniz.",
    ru: "Вы прошли все 33 дня.",
  },
  allDoneP: {
    en: "Keep your English active with daily review, the Sentence Lab and conversations.",
    az: "Gündəlik təkrar, Cümlə laboratoriyası və dialoqlarla ingiliscənizi aktiv saxlayın.",
    ru: "Поддерживайте английский: ежедневное повторение, Лаборатория и диалоги.",
  },
  unsure: {
    en: "Not sure where to start?",
    az: "Haradan başlayacağınızı bilmirsiniz?",
    ru: "Не знаете, с чего начать?",
  },
  unsureP: {
    en: "A short check (about 4 minutes) suggests a starting day. Or simply begin with Day 1 — most learners do.",
    az: "Qısa yoxlama (təxminən 4 dəqiqə) başlanğıc gün təklif edir. Və ya sadəcə 1-ci gündən başlayın — çoxu belə edir.",
    ru: "Короткая проверка (около 4 минут) подскажет, с какого дня начать. Или просто начните с 1-го дня — так делает большинство.",
  },
  check: {
    en: "Take the placement check",
    az: "Səviyyə yoxlamasından keç",
    ru: "Пройти проверку уровня",
  },
  day1: { en: "Start Day 1", az: "1-ci günə başla", ru: "Начать 1-й день" },
} as const;

function greeting(lang: Lang) {
  const h = new Date().getHours();
  return (h < 12 ? TX.morning : h < 18 ? TX.afternoon : TX.evening)[lang];
}

/** Lessons where each frame is introduced; a frame counts as learned when its lessons are done. */
const FRAME_DAYS: Record<string, number[]> = {
  existence: [1],
  states: [2],
  actions: [3],
  modals: [4],
  possession: [5],
  passive: [14],
};

export function TodayView() {
  const { state, hydrated, user } = useLearner();
  const { snapshot } = useRewards();
  const lang = useLang();
  const launchOpen = useLaunchOpen();
  if (!hydrated) return <TodaySkeleton />;

  const done = completedDays(state);
  const resume = inProgressLesson(state);
  const day = resume?.day ?? nextDay(state, TOTAL_DAYS);
  const s = summaryByDay(day)!;
  const finished = done.length === TOTAL_DAYS;
  const queue = buildQueue(Object.values(state.review), new Date(), 200);
  const upcoming = nextDue(Object.values(state.review));
  const today = state.activity[dayKey()] ?? { items: 0, correct: 0 };
  const goal = state.profile.dailyGoal;
  const st = streak(state);
  const fresh = done.length === 0 && !resume && state.attempts.length === 0;
  const doneSet = new Set(done);
  const stage = STAGES.find((x) => day >= x.days[0] && day <= x.days[1]) ?? STAGES[0];
  const framesLearned = FRAMES.filter((f) => FRAME_DAYS[f.id].every((d) => doneSet.has(d)));
  const spokenIds = new Set(Object.keys(snapshot?.speakingDone ?? {}));
  const openTopics = SPEAKING.filter((t) => !spokenIds.has(t.id));
  const topicPool = openTopics.length ? openTopics : SPEAKING;
  const topic = topicPool[hashString(dayKey()) % topicPool.length];
  const recentBadges = Object.entries(snapshot?.badges ?? {})
    .sort((a, b) => b[1].localeCompare(a[1]))
    .slice(0, 4)
    .map(([id]) => badgeById(id))
    .filter((b): b is NonNullable<typeof b> => !!b);
  const firstOpenChallenge = snapshot?.daily.find((c) => !c.claimed);
  const recommended = resume
    ? "lesson"
    : queue.length >= 8
      ? "review"
      : firstOpenChallenge?.href.includes("quest")
        ? "quest"
        : firstOpenChallenge?.href.includes("crossword")
          ? "crossword"
          : firstOpenChallenge?.href.includes("speaking")
            ? "speaking"
            : "lesson";

  const week = Array.from({ length: 7 }, (_, k) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - k));
    return {
      label: d.toLocaleDateString(undefined, { weekday: "narrow" }),
      active: (state.activity[dayKey(d)]?.items ?? 0) > 0,
      today: k === 6,
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[2.5rem] leading-[1.02] sm:text-[3.5rem]">
          {greeting(lang)}
          {state.profile.displayName ? `, ${state.profile.displayName}` : ""}
        </h1>
        <p className="mt-2 text-lg text-muted">{fresh ? TX.welcome[lang] : TX.daysDone[lang](done.length, TOTAL_DAYS)}</p>
      </div>

      <div className={`grid gap-4 ${fresh ? "" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"}`}>
        {!fresh && (
          <section
            aria-labelledby="rings"
            className="flex items-center gap-5 rounded-[2rem] bg-black p-5 text-[#f5f5f7] dark:border dark:border-line sm:gap-6 sm:p-8"
          >
            <Rings
              size={180}
              className="size-32 sm:size-44"
              rings={[
                {
                  label: "Daily goal",
                  value: today.items / goal,
                  text: `${Math.min(today.items, goal)} of ${goal} answers`,
                  from: "#ff375f",
                  to: "#ff8fb1",
                  track: "#3a0f1a",
                },
                {
                  label: "Course",
                  value: done.length / TOTAL_DAYS,
                  text: `${done.length} of ${TOTAL_DAYS} days`,
                  from: "#4f7bff",
                  to: "#b57bff",
                  track: "#141a3a",
                },
                {
                  label: "This week",
                  value: st.daysThisWeek / 7,
                  text: `${st.daysThisWeek} of 7 days`,
                  from: "#1ed6b4",
                  to: "#5bd6e0",
                  track: "#0b2a27",
                },
              ]}
            />
            <div className="flex min-w-0 flex-col gap-2 sm:gap-3">
              <h2 id="rings" className="text-lg font-bold sm:text-xl">
                {TX.rings[lang]}
              </h2>
              <p>
                <span className="block text-sm font-semibold text-[#ff6b8a]">{TX.goal[lang]}</span>
                <span className="text-xl font-bold tabular-nums sm:text-2xl">
                  {Math.min(today.items, goal)}
                  <span className="text-[#86868b]">
                    /{goal}
                  </span>
                </span>
                <span className="block text-xs text-[#86868b]">{TX.goalHint[lang]}</span>
              </p>
              <p>
                <span className="block text-sm font-semibold text-[#8da6ff]">{TX.course[lang]}</span>
                <span className="text-xl font-bold tabular-nums sm:text-2xl">
                  {done.length}
                  <span className="text-[#86868b]">/{TOTAL_DAYS}</span>
                </span>
                <span className="block text-xs text-[#86868b]">{TX.courseHint[lang]}</span>
              </p>
              <p>
                <span className="block text-sm font-semibold text-[#3ee0c2]">{TX.week[lang]}</span>
                <span className="text-xl font-bold tabular-nums sm:text-2xl">
                  {st.daysThisWeek}
                  <span className="text-[#86868b]">/7</span>
                </span>
                <span className="block text-xs text-[#86868b]">{TX.weekHint[lang]}</span>
              </p>
            </div>
          </section>
        )}

        {!finished ? (
          <Link
            href={`/learn/${s.day}`}
            className="glow-card group relative order-first flex min-h-[300px] lg:order-none flex-col justify-between overflow-hidden rounded-[2rem] p-6 transition-transform duration-300 hover:scale-[1.01] sm:p-8"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-6 -top-14 text-[16rem] font-extrabold leading-none tracking-[-0.08em] text-white/15"
            >
              {String(s.day).padStart(2, "0")}
            </span>
            <span className="relative text-sm font-semibold text-white/90">
              {resume ? TX.resumeKick[lang] : TX.nextKick[lang]} · {TX.day[lang]} {s.day} {TX.of[lang]} {TOTAL_DAYS} · {s.minutes} {TX.min[lang]}
              {!isFreeDay(s.day) && !launchOpen ? <Tr>{"· Premium"}</Tr> : ""}
            </span>
            <div className="relative flex flex-col gap-4">
              <h2 id="continue" className="text-[2.25rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[2.75rem]">
                <Tr>{s.title}</Tr>
              </h2>
              <span className="max-w-md text-white/90">
                <Tr>{s.objective}</Tr>
              </span>
              <span className="self-start rounded-full border border-white/40 bg-white/20 px-6 py-3 font-semibold backdrop-blur-xl">
                {resume ? TX.resume[lang] : TX.start[lang](s.day)}
              </span>
            </div>
          </Link>
        ) : (
          <section className={`${card} p-8`}>
            <h2 className="text-2xl font-bold">{TX.allDone[lang]}</h2>
            <p className="mt-1 text-ink-2">{TX.allDoneP[lang]}</p>
          </section>
        )}
      </div>

      <LaunchBanner />

      <StatusCard />

      {!fresh && <OrionCard compact />}

      {fresh && !state.profile.placement && (
        <section className={`${card} p-5 sm:p-6`}>
          <h2 className="text-lg font-bold">{TX.unsure[lang]}</h2>
          <p className="mt-1 text-ink-2">{TX.unsureP[lang]}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/onboarding" className={button("primary")}>
              {TX.check[lang]}
            </Link>
            <Link href="/learn/1" className={button("secondary")}>
              {TX.day1[lang]}
            </Link>
          </div>
        </section>
      )}

      {!fresh && (
        <>
          <Challenges kind="daily" />

          {/* play & practise */}
          <section aria-labelledby="play">
            <h2 id="play" className="mb-3 text-2xl font-bold">
              <Tr>{"Play and practise"}</Tr>
            </h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Tile href="/play/quest" title="Word Quest" sub="Battle the Muddles" Icon={IconSword} tone="frame-actions" pick={recommended === "quest"} />
              <Tile href="/play/crossword" title="Crossword" sub="Find the words" Icon={IconGrid} tone="frame-existence" pick={recommended === "crossword"} />
              <Tile href={`/speaking/${topic.id}`} title="Speaking" sub={topic.title} Icon={IconMic} tone="frame-modals" pick={recommended === "speaking"} />
              <Tile
                href="/practice"
                title="Review"
                sub={queue.length ? `${queue.length} ready` : "All caught up"}
                Icon={IconPractice}
                tone="frame-passive"
                pick={recommended === "review"}
              />
            </div>
          </section>

          {/* level */}
          <section aria-labelledby="eng-level" className={`${card} p-5`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="eng-level" className="font-bold">
                <Tr>{"Your English level"}</Tr>
              </h2>
              <Link href="/course" className="text-sm font-bold text-muted hover:text-ink">
                <Tr>{"Course map →"}</Tr>
              </Link>
            </div>
            <p className="mt-1 text-[1.4rem] font-bold leading-tight">{finished ? <Tr>{"Course complete"}</Tr> : `${stage.name} stage`}</p>
            <p className="text-sm text-muted">{finished ? <Tr>{"You've built all six structures and combined them."}</Tr> : stage.summary}</p>
            <div
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-2"
              role="progressbar"
              aria-label="Course progress"
              aria-valuenow={done.length}
              aria-valuemin={0}
              aria-valuemax={TOTAL_DAYS}
            >
              <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${(done.length / TOTAL_DAYS) * 100}%` }} />
            </div>
            <p className="mt-1 text-xs text-muted">
              {done.length} <Tr>{"of"}</Tr> {TOTAL_DAYS} <Tr>{"lessons ·"}</Tr> {framesLearned.length} <Tr>{"of 6 structures learned"}</Tr>
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="The six structures">
              {FRAMES.map((f) => {
                const got = framesLearned.includes(f);
                return (
                  <li
                    key={f.id}
                    className={`${f.className} rounded-full px-2.5 py-1 text-xs font-bold ${got ? "bg-f text-white dark:text-paper" : "bg-f-wash text-f border-f-soft border"}`}
                  >
                    {got ? "✓ " : ""}
                    <Tr>{f.name}</Tr>
                  </li>
                );
              })}
            </ul>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* review */}
            <section aria-labelledby="review" className={`${card} p-5`}>
              <h2 id="review" className="font-bold">
                <Tr>{"Review"}</Tr>
              </h2>
              {queue.length > 0 ? (
                <>
                  <p className="mt-1 text-[2rem] font-bold leading-none tabular-nums">{queue.length}</p>
                  <p className="mt-1 text-sm text-muted">
                    {queue.length === 1 ? <Tr>{"item is"}</Tr> : <Tr>{"items are"}</Tr>} <Tr>{"ready — mistakes first"}</Tr>
                  </p>
                  <Link href="/practice" className={`${button("primary")} mt-4`}>
                    <Tr>{"Start review"}</Tr>
                  </Link>
                </>
              ) : (
                <p className="mt-2 text-ink-2">
                  {Object.keys(state.review).length === 0 ? (
                    <Tr>{"Nothing to review yet. Items appear here after your first lesson."}</Tr>
                  ) : (
                    `All caught up. Next review: ${upcoming ? upcoming.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" }) : "soon"}.`
                  )}
                </p>
              )}
            </section>

            {/* goal + week */}
            <section aria-labelledby="goal" className={`${card} p-5`}>
              <h2 id="goal" className="font-bold">
                <Tr>{"Today's goal"}</Tr>
              </h2>
              <p className="mt-1 text-sm text-muted">
                {Math.min(today.items, goal)} <Tr>{"of"}</Tr> <Tr>{goal}</Tr> <Tr>{"answers"}</Tr>
              </p>
              <div
                className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface-2"
                role="progressbar"
                aria-label="Daily goal"
                aria-valuenow={Math.min(today.items, goal)}
                aria-valuemin={0}
                aria-valuemax={goal}
              >
                <div
                  className="h-full rounded-full bg-good transition-[width]"
                  style={{
                    width: `${Math.min(100, (today.items / goal) * 100)}%`,
                  }}
                />
              </div>
              <div className="mt-5 flex items-end justify-between">
                <ol className="flex gap-1.5" aria-label="Practice in the last 7 days">
                  {week.map((w, k) => (
                    <li key={k} className="flex flex-col items-center gap-1">
                      <span
                        className={`size-6 rounded-md ${w.active ? "bg-good" : "bg-surface-2"} ${w.today ? "ring-2 ring-ink/30" : ""}`}
                        aria-label={w.active ? "practiced" : "no practice"}
                      />
                      <span className="text-[0.7rem] text-muted" aria-hidden>
                        <Tr>{w.label}</Tr>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="text-right text-sm text-muted">
                  {state.profile.streaksEnabled && st.current > 1 ? (
                    <>
                      <span className="block text-lg font-bold text-ink">
                        {st.current} <Tr>{"days"}</Tr>
                      </span>
                      <Tr>{"in a row"}</Tr>
                    </>
                  ) : (
                    <>
                      <span className="block text-lg font-bold text-ink">{st.daysThisWeek}/7</span>
                      <Tr>{"days this week"}</Tr>
                    </>
                  )}
                </p>
              </div>
            </section>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Challenges kind="weekly" />
            <section aria-labelledby="badges" className={`${card} p-5`}>
              <div className="flex items-baseline justify-between">
                <h2 id="badges" className="font-bold">
                  <Tr>{"Badges"}</Tr>
                </h2>
                <Link href="/profile" className="text-sm font-bold text-muted hover:text-ink">
                  <Tr>{"All"}</Tr> {BADGES.length} →
                </Link>
              </div>
              {recentBadges.length ? (
                <ul className="mt-3 grid grid-cols-4 gap-2">
                  {recentBadges.map((b) => (
                    <li key={b.id} className="flex flex-col items-center text-center">
                      <BadgeMedal group={b.group} unlocked size={52} />
                      <span className="mt-1 text-xs font-bold leading-tight">
                        <Tr>{b.title}</Tr>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-ink-2">
                  <Tr>{"Finish a lesson, win a battle or solve a crossword to earn your first badge."}</Tr>
                </p>
              )}
            </section>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/lab" className={`${card} group p-5 hover:border-line-strong`}>
              <h2 className="font-bold">
                <Tr>{"Sentence Lab"}</Tr>
              </h2>
              <p className="mt-1 text-ink-2">
                <Tr>{"Pick a sentence and change it: past, future, negative, passive. See why each change happens."}</Tr>
              </p>
            </Link>
            <Link href="/scenarios" className={`${card} p-5 hover:border-line-strong`}>
              <h2 className="font-bold">
                <Tr>{"Conversations"}</Tr>
              </h2>
              <p className="mt-1 text-ink-2">
                <Tr>{"Practice real situations — ordering food, directions, interviews — with listening and role-play."}</Tr>
              </p>
            </Link>
          </div>
        </>
      )}

      {!user && isSupabaseConfigured() && done.length > 0 && (
        <section className="rounded-2xl border border-dashed border-line-strong p-5">
          <p className="font-bold">
            <Tr>{"Your progress is only on this device."}</Tr>
          </p>
          <p className="mt-1 text-ink-2">
            <Tr>{"Create a free account to keep it safe and continue on your phone or computer."}</Tr>
          </p>
          <Link href="/signup" className={`${button("secondary", "sm")} mt-3`}>
            <Tr>{"Create free account"}</Tr>
          </Link>
        </section>
      )}
    </div>
  );
}

function Tile({
  href,
  title,
  sub,
  Icon,
  tone,
  pick,
}: {
  href: string;
  title: string;
  sub: string;
  Icon: () => React.JSX.Element;
  tone: string;
  pick?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${tone} group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-[1.75rem] border p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:scale-[1.02] ${pick ? "border-f bg-f-tint" : "border-transparent bg-surface dark:border-line"}`}
    >
      {pick && (
        <span className="bg-f absolute right-3 top-3 rounded-full px-2 py-0.5 text-[0.68rem] font-black uppercase tracking-wide text-white dark:text-paper">
          <Tr>{"Next"}</Tr>
        </span>
      )}
      <span className="bg-f-tint text-f grid size-11 place-items-center rounded-2xl">
        <Icon />
      </span>
      <span>
        <span className="block font-bold leading-tight">
          <Tr>{title}</Tr>
        </span>
        <span className="mt-0.5 line-clamp-2 block text-sm text-muted">
          <Tr>{sub}</Tr>
        </span>
      </span>
    </Link>
  );
}

function TodaySkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <div className="h-9 w-64 animate-pulse rounded-lg bg-surface-2" />
      <div className="h-72 animate-pulse rounded-[2rem] bg-surface-2" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-40 animate-pulse rounded-2xl bg-surface-2" />
        <div className="h-40 animate-pulse rounded-2xl bg-surface-2" />
      </div>
      <span className="sr-only">
        <Tr>{"Loading your day…"}</Tr>
      </span>
    </div>
  );
}
