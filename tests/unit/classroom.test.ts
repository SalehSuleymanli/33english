import { describe, expect, it } from "vitest";
import { assignmentDone, frameAccuracy, studentSummary } from "@/lib/classroom/stats";

const L = (day: number, score: number) => ({ user_id: "u", day, status: "completed", best_score: score, completed_at: "2026-12-01" });
const A = (frame: string, correct: boolean) => ({ user_id: "u", frame, correct, created_at: "2026-12-01" });

describe("classroom stats", () => {
  it("summarises a student", () => {
    const s = studentSummary("u", [L(1, 90), L(2, 70), { ...L(3, 0), status: "started", best_score: null }], [...Array(6)].map((_, i) => A("actions", i < 2)).concat([A("states", true)]), "2026-12-05");
    expect(s.completedDays).toEqual([1, 2]);
    expect(s.currentDay).toBe(3);
    expect(s.avgScore).toBe(80);
    expect(s.weak).toBe("actions");
    expect(s.lastActive).toBe("2026-12-05");
  });
  it("new student starts on day 1 with no data", () => {
    const s = studentSummary("x", [], [], null);
    expect(s).toMatchObject({ currentDay: 1, avgScore: null, accuracy: null, weak: null });
  });
  it("accuracy per structure and homework status", () => {
    expect(frameAccuracy([A("passive", true), A("passive", false)])).toEqual([{ frame: "passive", total: 2, pct: 50 }]);
    expect(assignmentDone([1, 5], 5)).toBe(true);
    expect(assignmentDone([1], 5)).toBe(false);
    expect(assignmentDone([1], null)).toBe(false);
  });
});
