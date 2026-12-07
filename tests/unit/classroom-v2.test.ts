import { vi } from "vitest";
vi.mock("server-only", () => ({}));
import { describe, expect, it } from "vitest";
import { assignmentState, attendanceRate, isOverdue, monthOf, skillGrid, weakestStructure, type AssignmentRow, type StudentFacts } from "@/lib/classroom/stats";
import { describeExercise } from "@/lib/classroom/mistakes";
import { exercisesForFrame } from "@/content/lessons";
import { hwLink } from "@/components/classroom/shared";

const base: AssignmentRow = {
  id: "a1",
  kind: "day",
  day: 3,
  frame: null,
  topic_id: null,
  test_id: null,
  min_correct: 3,
  target_user: null,
  created_at: "2026-12-05T00:00:00Z",
  due_on: null,
};
const facts = (p: Partial<StudentFacts> = {}): StudentFacts => ({ completedDays: [], attempts: [], speakingTopics: [], tests: [], ticked: [], ...p });

describe("classroom v2 homework", () => {
  it("day homework is done when the day is completed", () => {
    expect(assignmentState(base, facts()).done).toBe(false);
    expect(assignmentState(base, facts({ completedDays: [3] })).done).toBe(true);
  });
  it("structure homework counts correct answers after it was set", () => {
    const a = { ...base, kind: "structure" as const, frame: "passive" };
    const at = (d: string, correct = true, frame = "passive") => ({ frame, correct, created_at: d });
    const f = facts({
      attempts: [
        at("2026-12-04T00:00:00Z"),
        at("2026-12-06T00:00:00Z"),
        at("2026-12-06T01:00:00Z", false),
        at("2026-12-06T02:00:00Z", true, "modals"),
        at("2026-12-07T00:00:00Z"),
      ],
    });
    expect(assignmentState(a, f)).toEqual({ done: false, progress: "2/3" });
    f.attempts.push(at("2026-12-07T01:00:00Z"));
    expect(assignmentState(a, f)).toEqual({ done: true, progress: "3/3" });
  });
  it("test homework takes the best score after it was set", () => {
    const a = { ...base, kind: "test" as const, test_id: "t1" };
    const f = facts({
      tests: [
        { test_id: "t1", percent: 90, created_at: "2026-12-01T00:00:00Z" },
        { test_id: "t1", percent: 60, created_at: "2026-12-06T00:00:00Z" },
      ],
    });
    expect(assignmentState(a, f)).toEqual({ done: true, progress: "60%" });
  });
  it("speaking and custom", () => {
    expect(assignmentState({ ...base, kind: "speaking", topic_id: "x" }, facts({ speakingTopics: ["x"] })).done).toBe(true);
    expect(assignmentState({ ...base, kind: "custom" }, facts({ ticked: ["a1"] })).done).toBe(true);
  });
  it("overdue only when not done and the date has passed", () => {
    expect(isOverdue("2026-12-01", false, "2026-12-02")).toBe(true);
    expect(isOverdue("2026-12-02", false, "2026-12-02")).toBe(false);
    expect(isOverdue("2026-12-01", true, "2026-12-02")).toBe(false);
    expect(isOverdue(null, false)).toBe(false);
  });
});

describe("classroom v2 stats", () => {
  it("attendance rate", () => {
    expect(attendanceRate([])).toBeNull();
    expect(attendanceRate([{ status: "present" }, { status: "late" }, { status: "absent" }, { status: "present" }])).toBe(63);
  });
  it("month of", () => {
    expect(monthOf("2026-12-19")).toBe("2026-12-01");
  });
  it("weakest structure needs 5 answers and < 75%", () => {
    const r = (frame: string, ok: number, bad: number) => [...Array(ok).fill({ frame, correct: true }), ...Array(bad).fill({ frame, correct: false })];
    expect(weakestStructure([...r("passive", 1, 2)])).toBeNull();
    expect(weakestStructure([...r("passive", 3, 3), ...r("modals", 2, 4), ...r("states", 9, 1)])).toBe("modals");
  });
  it("skill grid", () => {
    const g = skillGrid([
      { frame: "passive", skill: "questions", correct: true },
      { frame: "passive", skill: "questions", correct: false },
      { frame: "passive", skill: "meaning", correct: false },
    ]);
    expect(g).toEqual([{ frame: "passive", skill: "questions", ok: 1, total: 2, pct: 50 }]);
  });
});

describe("classroom v2 content", () => {
  it("every structure has practice exercises that can be described", () => {
    for (const f of ["existence", "states", "actions", "modals", "possession", "passive"]) {
      const xs = exercisesForFrame(f);
      expect(xs.length).toBeGreaterThan(10);
      expect(describeExercise(xs[0].exercise.id)?.model).toBeTruthy();
    }
  });
  it("homework links", () => {
    expect(hwLink({ ...base, title: "", note: "" })).toBe("/learn/3");
    expect(hwLink({ ...base, title: "", note: "", kind: "structure", frame: "modals" })).toBe("/practice?frame=modals");
    expect(hwLink({ ...base, title: "", note: "", kind: "custom" })).toBeNull();
  });
});
