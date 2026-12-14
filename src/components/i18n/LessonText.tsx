"use client";
import { createContext, useContext, type ReactNode } from "react";

/** English source text → translation, per language, for the lesson on screen. */
export type LessonTx = Partial<Record<"az" | "ru", Record<string, string>>>;

const Ctx = createContext<LessonTx | null>(null);

export function LessonTextProvider({ tx, children }: { tx?: LessonTx | null; children: ReactNode }) {
  const parent = useContext(Ctx);
  if (!tx) return <>{children}</>;
  // merge with an outer provider so an exercise's own text can sit inside a lesson
  const merged: LessonTx = parent ? { az: { ...parent.az, ...tx.az }, ru: { ...parent.ru, ...tx.ru } } : tx;
  return <Ctx.Provider value={merged}>{children}</Ctx.Provider>;
}

/** The lesson's own translation of an English string, if there is one. */
export function useLessonTx() {
  return useContext(Ctx);
}
