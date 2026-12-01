"use client";
import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n/useLang";
import { trPhrase } from "@/lib/i18n/phrases";

/** Interface text written in English in the code or data, shown in the learner's language when a translation exists. */
export function Tr({ children }: { children: ReactNode }) {
  const lang = useLang();
  return <>{typeof children === "string" ? trPhrase(children, lang) : children}</>;
}
