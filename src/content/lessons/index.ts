import "server-only";
/**
 * Lesson content lives on the server. Pages send a lesson to the browser only
 * after checking the learner may access it, so premium content never ships in
 * the public JavaScript bundle.
 */
import type { Exercise, Lesson } from "../types";
import { LESSON_LIST } from "./registry";
import { TEACH } from "../teach";
import { LESSON_AZ, LESSON_RU } from "../l10n/lessons";

/** Translations for the English strings of one exercise, so it can be shown outside its lesson. */
function exerciseTx(e: Exercise, az: Record<string, string>, ru: Record<string, string>): Exercise["tx"] {
  const own: Record<string, string> = {};
  const ownRu: Record<string, string> = {};
  const add = (s?: string) => {
    if (s && az[s]) own[s] = az[s];
    if (s && ru[s]) ownRu[s] = ru[s];
  };
  const x = e as Exercise & Record<string, unknown>;
  add(e.prompt);
  add(e.explanation);
  add(x.instruction as string | undefined);
  add(x.hint as string | undefined);
  Object.values((x.optionFeedback as Record<string, string> | undefined) ?? {}).forEach(add);
  ((x.traps as { feedback?: string }[] | undefined) ?? []).forEach((t) => add(t.feedback));
  ((x.alternatives as { note?: string }[] | undefined) ?? []).forEach((t) => add(t.note));
  ((x.questions as { prompt?: string; explanation?: string; optionFeedback?: Record<string, string> }[] | undefined) ?? []).forEach((q) => {
    add(q.prompt);
    add(q.explanation);
    Object.values(q.optionFeedback ?? {}).forEach(add);
  });
  return Object.keys(own).length || Object.keys(ownRu).length ? { az: own, ru: ownRu } : undefined;
}

const BY_DAY = new Map<number, Lesson>(
  LESSON_LIST.map((l) => {
    const az = LESSON_AZ[l.day] ?? {};
    const ru = LESSON_RU[l.day] ?? {};
    const tx = Object.keys(az).length || Object.keys(ru).length ? { az, ru } : undefined;
    return [l.day, { ...l, ...(TEACH[l.day] ? { teach: TEACH[l.day] } : {}), ...(tx ? { tx } : {}) }];
  }),
);
const EXERCISES = new Map<string, { exercise: Exercise; day: number }>();
for (const l of LESSON_LIST)
  for (const e of [...l.practice, ...l.review]) {
    const tx = exerciseTx(e, LESSON_AZ[l.day] ?? {}, LESSON_RU[l.day] ?? {});
    EXERCISES.set(e.id, { exercise: tx ? { ...e, tx } : e, day: l.day });
  }

export const getLesson = (day: number) => BY_DAY.get(day);
export const getExercise = (id: string) => EXERCISES.get(id);
/** Auto-checkable exercises that practise one structure (frame). */
export const exercisesForFrame = (frame: string) =>
  [...EXERCISES.values()].filter((x) => x.exercise.frame === frame && x.exercise.type !== "speak" && x.exercise.type !== "reading");
export const availableDays = () => [...BY_DAY.keys()].sort((a, b) => a - b);
