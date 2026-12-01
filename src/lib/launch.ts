/**
 * Launch period: everything is free until the end of 15 December 2026 (Baku time).
 * From 16 December the normal rules apply (Days 1–7 free, the rest Premium) — no deploy needed.
 */
export const LAUNCH_FREE_UNTIL = Date.parse("2026-12-16T00:00:00+04:00");

export const isLaunchFree = (now: number = Date.now()) => now < LAUNCH_FREE_UNTIL;

export const LAUNCH_END = { en: "15 December", az: "15 dekabr", ru: "15 декабря" } as const;
