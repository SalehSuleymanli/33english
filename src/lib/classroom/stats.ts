/** Pure helpers for the teacher dashboard (unit-tested). */
export type Attempt = { user_id: string; frame: string | null; correct: boolean; created_at: string };
export type Lesson = { user_id: string; day: number; status: string; best_score: number | null; completed_at: string | null };

export function studentSummary(uid: string, lessons: Lesson[], attempts: Attempt[], lastActive: string | null) {
  const mine = lessons.filter((l) => l.user_id === uid);
  const done = mine.filter((l) => l.status === "completed");
  const days = done.map((l) => l.day);
  const nextDay = days.length ? Math.min(33, Math.max(...days) + 1) : 1;
  const scores = done.map((l) => l.best_score).filter((x): x is number => x != null);
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  const tries = attempts.filter((a) => a.user_id === uid);
  const byFrame = frameAccuracy(tries);
  const weak = byFrame.filter((f) => f.total >= 5).sort((a, b) => a.pct - b.pct)[0] ?? null;
  const acc = tries.length ? Math.round((tries.filter((t) => t.correct).length / tries.length) * 100) : null;
  return {
    completedDays: days.sort((a, b) => a - b),
    currentDay: nextDay,
    avgScore: avg,
    accuracy: acc,
    weak: weak && weak.pct < 70 ? weak.frame : null,
    lastActive,
  };
}

export function frameAccuracy(attempts: Pick<Attempt, "frame" | "correct">[]) {
  const m = new Map<string, { ok: number; total: number }>();
  for (const a of attempts) {
    if (!a.frame) continue;
    const r = m.get(a.frame) ?? { ok: 0, total: 0 };
    r.total += 1;
    if (a.correct) r.ok += 1;
    m.set(a.frame, r);
  }
  return [...m.entries()].map(([frame, r]) => ({ frame, total: r.total, pct: Math.round((r.ok / r.total) * 100) }));
}

/** A homework is done when the student completed its day (any time before or after it was set). */
export const assignmentDone = (completedDays: number[], day: number | null) => (day == null ? false : completedDays.includes(day));

/* ---------------- v2 ---------------- */

export const GRID_SKILLS = ["form", "negatives", "questions", "tense", "word-order"] as const;
export type GridSkill = (typeof GRID_SKILLS)[number];
export type GridCell = { frame: string; skill: GridSkill; ok: number; total: number; pct: number };

/** Accuracy for every structure × skill pair (only answers that carry both tags). */
export function skillGrid(attempts: { frame: string | null; skill?: string | null; correct: boolean }[]): GridCell[] {
  const m = new Map<string, { ok: number; total: number }>();
  for (const a of attempts) {
    if (!a.frame || !a.skill || !(GRID_SKILLS as readonly string[]).includes(a.skill)) continue;
    const k = `${a.frame}|${a.skill}`;
    const r = m.get(k) ?? { ok: 0, total: 0 };
    r.total += 1;
    if (a.correct) r.ok += 1;
    m.set(k, r);
  }
  return [...m.entries()].map(([k, r]) => {
    const [frame, skill] = k.split("|");
    return { frame, skill: skill as GridSkill, ok: r.ok, total: r.total, pct: Math.round((r.ok / r.total) * 100) };
  });
}

export type AssignmentKind = "day" | "structure" | "speaking" | "test" | "custom";
export type AssignmentRow = {
  id: string;
  kind: AssignmentKind;
  day: number | null;
  frame: string | null;
  topic_id: string | null;
  test_id: string | null;
  min_correct: number;
  target_user: string | null;
  created_at: string;
  due_on: string | null;
};
export type StudentFacts = {
  completedDays: number[];
  attempts: { frame: string | null; correct: boolean; created_at: string }[];
  speakingTopics: string[];
  tests: { test_id: string; percent: number; created_at: string }[];
  ticked: string[]; // assignment ids the student marked done
};

/** Whether one student has done one homework, and how far along they are. */
export function assignmentState(a: AssignmentRow, f: StudentFacts): { done: boolean; progress: string | null } {
  switch (a.kind) {
    case "day":
      return { done: a.day != null && f.completedDays.includes(a.day), progress: null };
    case "structure": {
      const n = f.attempts.filter((x) => x.frame === a.frame && x.correct && x.created_at >= a.created_at).length;
      return { done: n >= a.min_correct, progress: `${Math.min(n, a.min_correct)}/${a.min_correct}` };
    }
    case "speaking":
      return { done: !!a.topic_id && f.speakingTopics.includes(a.topic_id), progress: null };
    case "test": {
      const tries = f.tests.filter((t) => t.test_id === a.test_id && t.created_at >= a.created_at);
      const best = tries.length ? Math.max(...tries.map((t) => t.percent)) : null;
      return { done: best != null, progress: best != null ? `${best}%` : null };
    }
    case "custom":
      return { done: f.ticked.includes(a.id), progress: null };
  }
}

/** Is a homework overdue for this student? (due date passed and not done) */
export const isOverdue = (dueOn: string | null, done: boolean, today = new Date().toISOString().slice(0, 10)) => !!dueOn && !done && dueOn < today;

/** Applies to everyone, or only to its target student. */
export const appliesTo = (a: { target_user: string | null }, uid: string) => !a.target_user || a.target_user === uid;

/** Attendance rate: present counts 1, late 0.5. */
export function attendanceRate(rows: { status: "present" | "late" | "absent" }[]) {
  if (!rows.length) return null;
  const pts = rows.reduce((n, r) => n + (r.status === "present" ? 1 : r.status === "late" ? 0.5 : 0), 0);
  return Math.round((pts / rows.length) * 100);
}

/** First day of the month (YYYY-MM-01) for a date. */
export const monthOf = (d: Date | string = new Date()) => (typeof d === "string" ? d : d.toISOString()).slice(0, 7) + "-01";

/** The structure a student should practise next: lowest accuracy with at least 5 answers, under 75%. */
export function weakestStructure(attempts: { frame: string | null; correct: boolean }[]) {
  const acc = frameAccuracy(attempts).filter((f) => f.total >= 5 && f.pct < 75);
  return acc.sort((a, b) => a.pct - b.pct)[0]?.frame ?? null;
}
