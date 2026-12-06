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
  return { completedDays: days.sort((a, b) => a - b), currentDay: nextDay, avgScore: avg, accuracy: acc, weak: weak && weak.pct < 70 ? weak.frame : null, lastActive };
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
