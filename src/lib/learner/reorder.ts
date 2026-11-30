import { V3_IDS } from "./reorder-v3-ids";

/**
 * Course reorder (v2): the 33 days now follow the order of the original
 * syllabus. Progress saved under the old day numbers is moved to the new ones,
 * so nobody loses a lesson they finished.
 *
 * Old days 12 and 21 (review checkpoints) and 33 (graduation) no longer exist.
 * Old days 18, 25 and 29 were each split into two lessons; their progress
 * moves to the first half, and the exercises that moved to the second half
 * keep their history there.
 */

/** old day → new day; null = that lesson no longer exists. */
export const OLD_TO_NEW: Record<number, number | null> = {
  1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10,
  11: 19, 12: null, 13: 17, 14: 11, 15: 16, 16: 18, 17: 15, 18: 24, 19: 29, 20: 30,
  21: null, 22: 12, 23: 14, 24: 13, 25: 22, 26: 20, 27: 27, 28: 26, 29: 21, 30: 31,
  31: 32, 32: 33, 33: null,
};

/** Exercises of old day 29 that now live in the new Day 28 (prepositions, as/like, so/such). */
const OLD29_TO_28 = new Set(["p01", "p02", "p04", "p05", "p08", "p09", "r02", "r03", "r04", "r05"]);

const pad = (n: number) => String(n).padStart(2, "0");

export const newDay = (old: number): number | null => (old === 0 ? 0 : (OLD_TO_NEW[old] ?? null));

/** "d11-p03" → "d19-p03". Ids that aren't lesson exercises (vocab:, bookmark:, lab…) pass through. */
export function newExerciseId(id: string): string | null {
  const m = /^d(\d\d)-(.+)$/.exec(id);
  if (!m) return id;
  const old = Number(m[1]);
  if (old === 29 && OLD29_TO_28.has(m[2])) return `d28-${m[2]}`;
  const d = OLD_TO_NEW[old];
  return d ? `d${pad(d)}-${m[2]}` : null;
}

/** Day an exercise belongs to after the move (follows the id, so split lessons land right). */
function dayOfId(id: string, fallback: number): number {
  const m = /^d(\d\d)-/.exec(id);
  return m ? Number(m[1]) : fallback;
}

type Shape = {
  lessons: Record<number, { day: number }>;
  attempts: { exerciseId: string; day: number }[];
  review: Record<string, { itemId: string; day: number }>;
  vocab: Record<string, { day: number }>;
  bookmarks: Record<string, { day: number }>;
};

/** Moves a v1 state (old numbering) to the new numbering. Pure; returns a new object. */
export function reorderState<T extends Shape>(s: T): T {
  const lessons: Record<number, T["lessons"][number]> = {};
  for (const [k, v] of Object.entries(s.lessons)) {
    const d = newDay(Number(k));
    if (d) lessons[d] = { ...v, day: d };
  }
  const attempts: T["attempts"] = [];
  for (const a of s.attempts) {
    const id = newExerciseId(a.exerciseId);
    const d = newDay(a.day);
    if (id === null || d === null) continue;
    attempts.push({ ...a, exerciseId: id, day: dayOfId(id, d) });
  }
  const review: Record<string, T["review"][string]> = {};
  for (const v of Object.values(s.review)) {
    const id = newExerciseId(v.itemId);
    const d = newDay(v.day);
    if (id === null) continue;
    review[id] = { ...v, itemId: id, day: dayOfId(id, d ?? 0) } as T["review"][string];
  }
  const reday = <V extends { day: number }>(rec: Record<string, V>) =>
    Object.fromEntries(Object.entries(rec).map(([k, v]) => [k, { ...v, day: newDay(v.day) ?? 0 }])) as Record<string, V>;
  return { ...s, lessons, attempts, review: review as T["review"], vocab: reday(s.vocab), bookmarks: reday(s.bookmarks) };
}

/* ---------------- v3: Day N = topic N of the syllabus (30 Nov 2026) ---------------- */


/** v3 day ← the v2 days it was built from. Merged days list several; split days repeat a source. */
export const V3_FROM_V2: Record<number, number[]> = {
  1: [1, 2], 2: [3, 4], 3: [5, 6, 7], 4: [8, 9], 5: [10], 6: [11], 7: [12], 8: [13], 9: [14], 10: [15],
  11: [16], 12: [17], 13: [18], 14: [19], 15: [20], 16: [14], 17: [21], 18: [22], 19: [23], 20: [24],
  21: [25], 22: [26], 23: [27], 24: [27], 25: [26], 26: [27], 27: [28], 28: [29], 29: [30], 30: [28],
  31: [31], 32: [32], 33: [33],
};

/** v2 day → main v3 day (for things tied to one day: answers, saved words, bookmarks). */
export const V2_TO_V3: Record<number, number> = {
  1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 8: 4, 9: 4, 10: 5, 11: 6, 12: 7, 13: 8, 14: 9, 15: 10, 16: 11,
  17: 12, 18: 13, 19: 14, 20: 15, 21: 17, 22: 18, 23: 19, 24: 20, 25: 21, 26: 22, 27: 23, 28: 27, 29: 28,
  30: 29, 31: 31, 32: 32, 33: 33,
};

/** Old exercise id → new id; exercises that no longer exist get an "old:" prefix so they never clash. */
export function v3ExerciseId(id: string): string {
  if (!/^d\d\d-/.test(id)) return id;
  return V3_IDS[id] ?? `old:${id}`;
}

type LessonRec = { day: number; status: string; updatedAt?: string };

/** A merged day counts as completed only when every lesson it was built from was completed. */
export function reorderStateV3<T extends Shape>(s: T): T {
  const lessons: Record<number, T["lessons"][number]> = {};
  for (const [nd, srcs] of Object.entries(V3_FROM_V2)) {
    const recs = srcs.map((d) => s.lessons[d] as unknown as LessonRec | undefined).filter(Boolean) as LessonRec[];
    if (!recs.length) continue;
    const all = recs.length === srcs.length && recs.every((r) => r.status === "completed");
    const latest = [...recs].sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""))[0];
    lessons[Number(nd)] = { ...(latest as object), day: Number(nd), status: all ? "completed" : "started" } as T["lessons"][number];
  }
  const attempts: T["attempts"] = s.attempts.map((a) => {
    const id = v3ExerciseId(a.exerciseId);
    return { ...a, exerciseId: id, day: dayOfId(id, V2_TO_V3[a.day] ?? 0) };
  });
  const review: Record<string, T["review"][string]> = {};
  for (const v of Object.values(s.review)) {
    const id = v3ExerciseId(v.itemId);
    if (id.startsWith("old:")) continue; // that exercise no longer exists
    review[id] = { ...v, itemId: id, day: dayOfId(id, V2_TO_V3[v.day] ?? 0) } as T["review"][string];
  }
  const reday = <V extends { day: number }>(rec: Record<string, V>) =>
    Object.fromEntries(Object.entries(rec).map(([k, v]) => [k, { ...v, day: V2_TO_V3[v.day] ?? v.day }])) as Record<string, V>;
  return { ...s, lessons, attempts, review: review as T["review"], vocab: reday(s.vocab), bookmarks: reday(s.bookmarks) };
}
