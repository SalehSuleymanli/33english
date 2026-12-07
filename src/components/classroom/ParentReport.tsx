"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/lib/i18n/useLang";
import { trPhrase } from "@/lib/i18n/phrases";
import { frameById } from "@/content/frames";
import type { FrameId } from "@/content/types";
import { card } from "@/components/ui/styles";
import { CT } from "./text";
import { getJSON } from "./api";
import { fmtDate } from "./shared";

type Report = {
  student: string;
  className: string;
  currentDay: number;
  completed: number;
  avgScore: number | null;
  accuracy: number | null;
  strong: string[];
  weak: string[];
  attendance: number | null;
  homeworkDone: number;
  homeworkTotal: number;
  lastActive: string | null;
  activeDays30: number;
  generatedAt: string;
};

/** /report?t=… — read-only progress report for a parent. */
export function ParentReport() {
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const frameName = (f: string) => trPhrase(frameById(f as FrameId)?.name ?? f, lang);
  const token = useSearchParams().get("t") ?? "";
  const [r, setR] = useState<Report | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let live = true;
    getJSON<Report>(`/api/report?t=${encodeURIComponent(token)}`).then((x) => {
      if (!live) return;
      if (x.data) setR(x.data);
      else setErr(trPhrase(x.error ?? "", lang));
    });
    return () => {
      live = false;
    };
  }, [token, lang]);

  const stat = (label: string, value: string, sub?: string) => (
    <div className={`${card} p-5`}>
      <p className="text-sm font-semibold text-muted">{label}</p>
      <p className="mt-1 text-3xl font-extrabold tabular-nums">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      {err && <p className="rounded-xl bg-bad/10 p-4 font-semibold text-bad">{err}</p>}
      {!r && !err && <div className="h-64 animate-pulse rounded-2xl bg-surface-2" aria-busy="true" />}
      {r && (
        <div className="flex flex-col gap-6">
          <header>
            <p className="text-sm font-semibold text-muted">{t("reportTitle")}</p>
            <h1 className="mt-1 text-[2.25rem] leading-tight font-extrabold tracking-[-0.03em]">{r.student}</h1>
            <p className="text-ink-2">
              {r.className} · {fmtDate(r.generatedAt, lang)}
            </p>
          </header>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {stat(t("day"), `${r.currentDay} / 33`, `${r.completed} ${t("daysDone").toLowerCase()}`)}
            {stat(t("accuracy"), r.accuracy != null ? `${r.accuracy}%` : "—")}
            {stat(t("score"), r.avgScore != null ? `${r.avgScore}%` : "—")}
            {stat(t("homework"), r.homeworkTotal ? `${r.homeworkDone} / ${r.homeworkTotal}` : "—")}
            {stat(t("attendance"), r.attendance != null ? `${r.attendance}%` : "—")}
            {stat(t("reportActive"), `${r.activeDays30}`, r.lastActive ? `${t("lastActive")}: ${fmtDate(r.lastActive, lang)}` : undefined)}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <section className={`${card} p-5`}>
              <h2 className="font-bold text-good">{t("reportStrong")}</h2>
              <p className="mt-2">{r.strong.length ? r.strong.map(frameName).join(", ") : "—"}</p>
            </section>
            <section className={`${card} p-5`}>
              <h2 className="font-bold text-bad">{t("reportWeak")}</h2>
              <p className="mt-2">{r.weak.length ? r.weak.map(frameName).join(", ") : "—"}</p>
            </section>
          </div>
          <p className="text-xs text-muted">{t("reportFooter")}</p>
        </div>
      )}
    </div>
  );
}
