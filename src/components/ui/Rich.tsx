"use client";
import { Fragment } from "react";
import { useLang } from "@/lib/i18n/useLang";
import { useLessonTx } from "@/components/i18n/LessonText";

/** Renders **highlighted** grammar words in the current frame color. Content is authored, not user input.
 *  Inside a lesson, the text is shown in the learner's language when the lesson has a translation. */
export function Rich({ text }: { text: string }) {
  const lang = useLang();
  const tx = useLessonTx();
  const shown = (lang !== "en" && tx?.[lang]?.[text]) || text;
  const parts = shown.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="text-f font-bold">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** Strip markup (for speech, plain-text contexts). */
export const plain = (s: string) => s.replace(/\*\*/g, "");
