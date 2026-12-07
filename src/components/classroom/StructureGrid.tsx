"use client";
import { frameById } from "@/content/frames";
import type { FrameId } from "@/content/types";
import { trPhrase } from "@/lib/i18n/phrases";
import { useLang } from "@/lib/i18n/useLang";
import { CT } from "./text";
import { FRAME_IDS, heat } from "./shared";

const SKILLS = ["form", "negatives", "questions", "tense", "word-order"] as const;
type Cell = { frame: string; skill: string; ok: number; total: number; pct: number };

/** Structure × skill heat map. Cells with fewer than 3 answers are shown as empty. */
export function StructureGrid({ grid }: { grid: Cell[] }) {
  const lang = useLang();
  const cell = (f: string, s: string) => grid.find((g) => g.frame === f && g.skill === s);
  const total = (f: string) => {
    const rows = grid.filter((g) => g.frame === f);
    const t = rows.reduce((n, r) => n + r.total, 0);
    return t ? Math.round((rows.reduce((n, r) => n + r.ok, 0) / t) * 100) : null;
  };
  if (!grid.length) return <p className="text-muted">{CT.noData[lang]}</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-separate border-spacing-1 text-sm">
        <thead>
          <tr className="text-left text-muted">
            <th className="p-2 font-semibold" />
            {SKILLS.map((s) => (
              <th key={s} className="p-2 text-center font-semibold">
                {CT.skills[s][lang]}
              </th>
            ))}
            <th className="p-2 text-center font-semibold">∑</th>
          </tr>
        </thead>
        <tbody>
          {FRAME_IDS.map((f) => {
            const all = total(f);
            return (
              <tr key={f}>
                <th className="p-2 text-left font-bold">{trPhrase(frameById(f as FrameId)?.name ?? f, lang)}</th>
                {SKILLS.map((s) => {
                  const c = cell(f, s);
                  const pct = c && c.total >= 3 ? c.pct : null;
                  return (
                    <td
                      key={s}
                      className={`rounded-lg p-2 text-center font-bold tabular-nums ${heat(pct)}`}
                      title={c ? `${c.ok}/${c.total} ${CT.answers[lang]}` : ""}
                    >
                      {pct == null ? "·" : `${pct}%`}
                    </td>
                  );
                })}
                <td className={`rounded-lg p-2 text-center font-extrabold tabular-nums ${heat(all)}`}>{all == null ? "·" : `${all}%`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
