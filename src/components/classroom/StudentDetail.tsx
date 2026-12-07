"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLang } from "@/lib/i18n/useLang";
import { trPhrase } from "@/lib/i18n/phrases";
import { frameById } from "@/content/frames";
import type { FrameId } from "@/content/types";
import { button, card } from "@/components/ui/styles";
import { CT } from "./text";
import { act, getJSON } from "./api";
import { StructureGrid } from "./StructureGrid";
import { fmtDate, fmtMonth, type Hw, hwTitle } from "./shared";

type Data = {
  class: { id: string; name: string; fee: number };
  student: {
    id: string;
    name: string;
    email: string;
    currentDay: number;
    completedDays: number[];
    avgScore: number | null;
    accuracy: number | null;
    weak: string | null;
    lastActive: string | null;
    homework: { id: string; done: boolean; progress: string | null; overdue: boolean }[];
    homeworkDone: number;
    homeworkTotal: number;
    attendance: number | null;
    weekXp: number;
    activeDays: string[];
  };
  grid: { frame: string; skill: string; ok: number; total: number; pct: number }[];
  mistakes: { prompt: string; model: string; answer: string | null; at: string; frame: string | null; day: number | null }[];
  assignments: (Hw & { target_user: string | null })[];
  sessions: { id: string; held_on: string; topic: string; status: "present" | "late" | "absent" | null }[];
  payments: { month: string; amount: number; paid_on: string }[];
  report: string | null;
};

export function StudentDetail({ classId, id }: { classId: string; id: string }) {
  const lang = useLang();
  const router = useRouter();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const frameName = (f: string) => trPhrase(frameById(f as FrameId)?.name ?? f, lang);
  const [d, setD] = useState<Data | null>(null);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const [now] = useState(() => Date.now());
  const url = `/api/classroom/student?class=${classId}&id=${id}`;

  const load = useCallback(async () => {
    const r = await getJSON<Data>(url);
    if (r.data) setD(r.data);
    else setErr(trPhrase(r.error ?? "", lang));
  }, [url, lang]);
  useEffect(() => {
    let live = true;
    getJSON<Data>(url).then((r) => {
      if (!live) return;
      if (r.data) setD(r.data);
      else setErr(trPhrase(r.error ?? "", lang));
    });
    return () => {
      live = false;
    };
  }, [url, lang]);
  const run = async (body: Record<string, unknown>, after?: () => void) => {
    setErr("");
    const r = await act(body);
    if (!r.ok) return setErr(trPhrase(r.error ?? "", lang));
    after?.();
    await load();
  };

  const back = (
    <Link href={`/classes/class?id=${classId}`} className="text-sm text-muted underline">
      {t("back")}
    </Link>
  );
  if (!d)
    return (
      <div>
        {back}
        {err ? <p className="mt-4 text-bad">{err}</p> : <p className="mt-4 text-muted">…</p>}
      </div>
    );

  const s = d.student;
  const active = new Set(s.activeDays);
  const days = Array.from({ length: 35 }, (_, i) => new Date(now - (34 - i) * 86_400_000).toISOString().slice(0, 10));
  const reportUrl = d.report && typeof window !== "undefined" ? `${window.location.origin}/report?t=${d.report}` : "";
  const stat = (label: string, value: string) => (
    <div className={`${card} p-4`}>
      <p className="text-xs font-semibold text-muted">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tabular-nums">{value}</p>
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        {back}
        <h1 className="mt-2 text-[2rem] font-extrabold tracking-[-0.03em]">{s.name || s.email.split("@")[0]}</h1>
        <p className="text-sm text-muted">
          {s.email} · {d.class.name}
        </p>
      </div>
      {err && (
        <p role="alert" className="rounded-xl bg-bad/10 p-3 text-sm font-semibold text-bad">
          {err}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stat(t("day"), `${s.currentDay} · ${s.completedDays.length}/33`)}
        {stat(t("accuracy"), s.accuracy != null ? `${s.accuracy}%` : "—")}
        {stat(t("homework"), s.homeworkTotal ? `${s.homeworkDone}/${s.homeworkTotal}` : "—")}
        {stat(t("attendance"), s.attendance != null ? `${s.attendance}%` : "—")}
      </div>

      <section className={`${card} p-5`}>
        <h2 className="font-bold">{t("activity")}</h2>
        <div className="mt-3 grid w-fit grid-flow-col grid-rows-7 gap-1">
          {days.map((x) => (
            <span key={x} title={x} className={`size-4 rounded ${active.has(x) ? "bg-good" : "bg-surface-2"}`} />
          ))}
        </div>
      </section>

      <section className={`${card} p-5`}>
        <h2 className="mb-4 font-bold">{t("tabMap")}</h2>
        <StructureGrid grid={d.grid} />
      </section>

      <section className={`${card} p-5`}>
        <h2 className="font-bold">{t("mistakes")}</h2>
        {!d.mistakes.length && <p className="mt-2 text-muted">{t("noMistakes")}</p>}
        <ul className="mt-3 flex flex-col divide-y divide-line">
          {d.mistakes.map((m, i) => (
            <li key={i} className="py-3 text-sm">
              <p className="flex flex-wrap gap-2 text-xs text-muted">
                <span>{fmtDate(m.at, lang)}</span>
                {m.day && (
                  <span>
                    {t("day")} {m.day}
                  </span>
                )}
                {m.frame && <span className="font-semibold">{frameName(m.frame)}</span>}
              </p>
              <p className="mt-1 font-semibold">{m.prompt}</p>
              {m.answer && (
                <p className="mt-1">
                  <span className="text-muted">{t("wrote")}: </span>
                  <span className="text-bad line-through decoration-bad/40">{m.answer}</span>
                </p>
              )}
              <p>
                <span className="text-muted">{t("correctAns")}: </span>
                <span className="font-semibold text-good">{m.model}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className={`${card} p-5`}>
          <h2 className="font-bold">{t("tabHomework")}</h2>
          {!d.assignments.length && <p className="mt-2 text-muted">{t("noHomework")}</p>}
          <ul className="mt-3 flex flex-col divide-y divide-line text-sm">
            {d.assignments.map((a) => {
              const st = s.homework.find((h) => h.id === a.id);
              return (
                <li key={a.id} className="flex items-center gap-2 py-2">
                  <span className={st?.done ? "text-good" : st?.overdue ? "text-bad" : "text-muted"}>{st?.done ? "✓" : "○"}</span>
                  <span className="flex-1">
                    {hwTitle(a, lang)}
                    {a.target_user && <span className="ml-2 text-xs font-semibold text-accent">{t("personal")}</span>}
                  </span>
                  {st?.progress && !st.done && <span className="text-xs tabular-nums text-muted">{st.progress}</span>}
                  {st?.overdue && <span className="text-xs font-semibold text-bad">{t("overdue")}</span>}
                </li>
              );
            })}
          </ul>
        </section>

        <section className={`${card} p-5`}>
          <h2 className="font-bold">{t("tabLessons")}</h2>
          {!d.sessions.length && <p className="mt-2 text-muted">{t("noLessons")}</p>}
          <ul className="mt-3 flex flex-col divide-y divide-line text-sm">
            {d.sessions.map((x) => (
              <li key={x.id} className="flex items-center gap-3 py-2">
                <span className="tabular-nums text-muted">{fmtDate(x.held_on, lang)}</span>
                <span className="flex-1">{x.topic || "—"}</span>
                <span
                  className={
                    x.status === "present" ? "text-good" : x.status === "late" ? "text-warn" : x.status === "absent" ? "font-semibold text-bad" : "text-muted"
                  }
                >
                  {x.status ? t(x.status) : "—"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={`${card} p-5`}>
        <h2 className="font-bold">{t("tabPayments")}</h2>
        {!d.payments.length ? (
          <p className="mt-2 text-muted">{t("unpaid")}</p>
        ) : (
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {d.payments.map((p) => (
              <li key={p.month} className="rounded-full bg-good/10 px-3 py-1 font-semibold text-good capitalize">
                {fmtMonth(p.month, lang)} · {Number(p.amount)} AZN
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={`${card} border-accent/40 p-5`}>
        <h2 className="font-bold">{t("report")}</h2>
        <p className="mt-1 text-sm text-ink-2">{t("reportLead")}</p>
        {d.report ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <input
              readOnly
              value={reportUrl}
              className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface-2 px-3 font-mono text-xs"
              onFocus={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              className={button("secondary", "sm")}
              onClick={() => {
                void navigator.clipboard?.writeText(reportUrl);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? t("copied") : t("copy")}
            </button>
            <a className={button("secondary", "sm")} href={`https://wa.me/?text=${encodeURIComponent(reportUrl)}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <button
              type="button"
              className="text-xs text-muted underline hover:text-bad"
              onClick={() => void run({ action: "revokeReport", classId, userId: id })}
            >
              {t("revoke")}
            </button>
          </div>
        ) : (
          <button type="button" className={`${button("primary", "sm")} mt-3`} onClick={() => void run({ action: "reportLink", classId, userId: id })}>
            {t("makeLink")}
          </button>
        )}
      </section>

      <button
        type="button"
        className="w-fit text-sm text-muted underline hover:text-bad"
        onClick={() => confirm(t("removeConfirm")) && void run({ action: "remove", classId, userId: id }, () => router.push(`/classes/class?id=${classId}`))}
      >
        {t("remove")}
      </button>
    </div>
  );
}

/** /classes/student?class=…&id=… */
export function StudentDetailFromQuery() {
  const p = useSearchParams();
  return <StudentDetail classId={p.get("class") ?? ""} id={p.get("id") ?? ""} />;
}
