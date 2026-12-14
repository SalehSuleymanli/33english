"use client";
import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n/useLang";
import { trPhrase } from "@/lib/i18n/phrases";
import { useLessonTx } from "./LessonText";

/** Interface text written in English in the code or data, shown in the learner's language when a translation exists. */
export function Tr({ children }: { children: ReactNode }) {
  const lang = useLang();
  const tx = useLessonTx();
  if (typeof children !== "string") return <>{children}</>;
  const own = lang !== "en" ? tx?.[lang]?.[children] : undefined;
  return <>{own ?? trPhrase(children, lang)}</>;
}
