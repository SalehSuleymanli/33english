import { describe, expect, it } from "vitest";
import { HARD_FIXES, HARD_GRAMMAR, NATURAL } from "@/content/conquest-bank";
import { GRAMMAR } from "@/content/quest";
import { STEPS, matchQuestions, tierOfStep } from "@/lib/game/conquest";

describe("Word Empires difficulty", () => {
  it("bank items have one correct, distinct option", () => {
    for (const q of [...HARD_GRAMMAR, ...NATURAL]) {
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.sentence).toContain("___");
    }
    for (const f of HARD_FIXES) expect(new Set([f.right, f.wrong, f.decoy]).size).toBe(3);
  });
  it("gets harder in later rounds", () => {
    expect(tierOfStep(0)).toBe(1);
    expect(tierOfStep(STEPS.length - 1)).toBe(3);
    const tiers = STEPS.map((s) => tierOfStep(s.index));
    for (let i = 1; i < tiers.length; i++) expect(tiers[i]).toBeGreaterThanOrEqual(tiers[i - 1]);
  });
  it("never repeats a question in a match and uses advanced items late", () => {
    const basic = new Set(GRAMMAR.map((g) => g.sentence));
    for (const seed of [1, 2, 3, 99, 4242]) {
      const qs = matchQuestions(seed);
      const prompts = qs.filter((q) => q.kind !== "fix").map((q) => q.prompt);
      expect(new Set(prompts).size).toBe(prompts.length);
      const late = qs.slice(-10);
      expect(late.some((q) => basic.has(q.prompt))).toBe(false);
      expect(new Set(late.map((q) => q.kind)).size).toBeGreaterThanOrEqual(3);
    }
  });
});
