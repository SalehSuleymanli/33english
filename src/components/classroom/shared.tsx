"use client";
import { ALL_TESTS } from "@/content/tests";
import { SPEAKING, speakingById } from "@/content/speaking";
import { FRAMES } from "@/content/frames";
import type { Lang } from "@/lib/i18n";
import { trPhrase } from "@/lib/i18n/phrases";
import { CT } from "./text";

/** Auto-made titles ("Practice: Passive") are shown in the viewer's language. */
export function hwTitle(a: { title: string; kind: string; frame: string | null }, lang: Lang) {
  const f = a.frame ? FRAMES.find((x) => x.id === a.frame) : null;
  if (a.kind === "structure" && f && a.title === `Practice: ${f.name}`) return `${CT.practise[lang]}: ${trPhrase(f.name, lang)}`;
  return a.title;
}

export type Kind = "day" | "structure" | "speaking" | "test" | "custom";
export type Hw = {
  id: string;
  title: string;
  note: string;
  kind: Kind;
  day: number | null;
  frame: string | null;
  topic_id: string | null;
  test_id: string | null;
  due_on: string | null;
  min_correct?: number;
};

export const input = "h-11 w-full rounded-xl border border-line-strong bg-surface px-3 focus:border-accent focus:outline-none";
export const daysAgo = (d: string | null) => (d ? Math.floor((Date.now() - Date.parse(d)) / 86_400_000) : null);
export const fmtDate = (d: string, lang: Lang) => new Date(d).toLocaleDateString(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "short" });
export const fmtMonth = (d: string, lang: Lang) =>
  new Date(d + "T00:00:00").toLocaleDateString(lang === "en" ? "en-GB" : lang, { month: "long", year: "numeric" });
export const FRAME_IDS = FRAMES.map((f) => f.id);
export const TOPICS = SPEAKING;
export const TESTS = ALL_TESTS;
export const testTitle = (id: string, lang: Lang) => {
  const t = ALL_TESTS.find((x) => x.id === id);
  return t ? (t.title[lang] ?? t.title.en) : id;
};

/** Where a student goes to do a piece of homework. */
export function hwLink(a: Hw): string | null {
  if (a.kind === "day" && a.day) return `/learn/${a.day}`;
  if (a.kind === "structure" && a.frame) return `/practice?frame=${a.frame}`;
  if (a.kind === "speaking" && a.topic_id && speakingById(a.topic_id)) return `/speaking/${a.topic_id}`;
  if (a.kind === "test" && a.test_id) {
    const t = ALL_TESTS.find((x) => x.id === a.test_id);
    if (!t) return null;
    return t.kind === "exam" ? `/exams/${t.id}` : t.kind === "reading" ? `/reading/${t.id}` : `/ielts/reading/${t.id}`;
  }
  return null;
}

/** Colour for an accuracy %. */
export const heat = (pct: number | null) =>
  pct == null
    ? "bg-surface-2 text-muted"
    : pct >= 85
      ? "bg-good/20 text-good"
      : pct >= 70
        ? "bg-good/10 text-ink"
        : pct >= 55
          ? "bg-warn/15 text-ink"
          : "bg-bad/15 text-bad";
