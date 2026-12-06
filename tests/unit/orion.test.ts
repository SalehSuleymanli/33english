import { describe, expect, it } from "vitest";
import { orionDue } from "@/lib/rewards/orion";
import { maxOrionDiscount } from "@/lib/pricing";

const base = { today: {}, todayXp: 0, streak: 0, stages: [] as string[] };

describe("orion", () => {
  it("gives nothing for an idle day", () => {
    expect(orionDue(base, "2026-12-01")).toEqual([]);
  });
  it("gives at most two capped points per day", () => {
    const g = orionDue({ ...base, today: { lesson_complete: 3 }, todayXp: 500 }, "2026-12-01");
    expect(orionDue({ ...base, today: { lesson_replay: 5 }, todayXp: 40 }, "d")).toEqual([]);
    const capped = g.filter((x) => x.capped);
    expect(capped.reduce((n, x) => n + x.amount, 0)).toBe(2);
    expect(new Set(capped.map((x) => x.kind + x.ref)).size).toBe(capped.length);
  });
  it("adds streak and stage bonuses", () => {
    const g = orionDue({ ...base, streak: 14, stages: ["foundation"] }, "2026-12-01");
    expect(g).toContainEqual({ kind: "streak", ref: "14@2026-12-01", amount: 3, capped: false });
    expect(g).toContainEqual({ kind: "stage", ref: "foundation", amount: 5, capped: false });
    expect(orionDue({ ...base, streak: 13 }, "x")).toEqual([]);
  });
  it("discount never exceeds half the price", () => {
    expect(maxOrionDiscount(120, 10)).toBe(10);
    expect(maxOrionDiscount(120, 500)).toBe(50);
    expect(maxOrionDiscount(30, 500)).toBe(15);
    expect(maxOrionDiscount(49, 500)).toBe(24);
    expect(maxOrionDiscount(49, -3)).toBe(0);
  });
});
