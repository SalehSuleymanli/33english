"use client";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLang } from "@/lib/i18n/useLang";
import { trPhrase } from "@/lib/i18n/phrases";
import { frameById } from "@/content/frames";
import type { FrameId } from "@/content/types";
import { button, card } from "@/components/ui/styles";
import { CT } from "./text";
import { act, getJSON } from "./api";

type Student = { id: string; name: string; email: string; currentDay: number; completedDays: number[]; avgScore: number | null; accuracy: number | null; weak: string | null; lastActive: string | null; homework: { id: string; done: boolean }[] };
type Data = {
  class: { id: string; name: string; code: string };
  students: Student[];
  assignments: { id: string; title: string; day: number | null; due_on: string | null; note: string; doneCount: number }[];
  hardest: { frame: string; pct: number; total: number }[];
};

const input = "h-11 w-full rounded-xl border border-line-strong bg-surface px-3 focus:border-accent focus:outline-none";
const daysAgo = (d: string | null) => (d ? Math.floor((Date.now() - Date.parse(d)) / 86_400_000) : null);

export function ClassDashboard({ id }: { id: string }) {
  const lang = useLang();
  const router = useRouter();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const frameName = (f: string) => trPhrase(frameById(f as FrameId)?.name ?? f, lang);
  const [d, setD] = useState<Data | null>(null);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const [hw, setHw] = useState({ title: "", day: "", dueOn: "", note: "" });

  const load = useCallback(async () => {
    const r = await getJSON<Data>(`/api/classroom/class/${id}`);
    if (r.data) setD(r.data);
    else setErr(trPhrase(r.error ?? "", lang));
  }, [id, lang]);
  useEffect(() => {
    let live = true;
    getJSON<Data>(`/api/classroom/class/${id}`).then((r) => {
      if (!live) return;
      if (r.data) setD(r.data);
      else setErr(trPhrase(r.error ?? "", lang));
    });
    return () => {
      live = false;
    };
  }, [id, lang]);

  const run = async (body: Record<string, unknown>, after?: () => void) => {
    setErr("");
    const r = await act(body);
    if (!r.ok) return setErr(trPhrase(r.error ?? "", lang));
    after?.();
    await load();
  };

  if (!d)
    return (
      <div>
        <Link href="/classes" className="text-sm text-muted underline">
          {t("back")}
        </Link>
        {err ? <p className="mt-4 text-bad">{err}</p> : <p className="mt-4 text-muted">…</p>}
      </div>
    );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link href="/classes" className="text-sm text-muted underline">
          {t("back")}
        </Link>
        <h1 className="mt-2 text-[2rem] font-extrabold tracking-[-0.03em]">{d.class.name}</h1>
        <p className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold text-muted">{t("code")}:</span>
          <span className="rounded-xl bg-surface-2 px-3 py-1.5 font-mono text-xl font-extrabold tracking-[0.3em]">{d.class.code}</span>
          <button
            type="button"
            className={button("secondary", "sm")}
            onClick={() => {
              void navigator.clipboard?.writeText(d.class.code);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
          >
            {copied ? t("copied") : t("copy")}
          </button>
          <span className="text-sm text-muted">{t("shareCode")}</span>
        </p>
      </div>

      {err && (
        <p role="alert" className="rounded-xl bg-bad/10 p-3 text-sm font-semibold text-bad">
          {err}
        </p>
      )}

      {!!d.hardest.length && (
        <section className={`${card} p-5`}>
          <h2 className="font-bold">{t("hardest")}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {d.hardest.map((h) => (
              <li key={h.frame} className="rounded-full bg-bad/10 px-3 py-1 text-sm font-semibold text-bad">
                {frameName(h.frame)} · {h.pct}%
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* students */}
      <section className={`${card} overflow-x-auto p-0`}>
        {d.students.length === 0 ? (
          <p className="p-6 text-muted">{t("noStudents")}</p>
        ) : (
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="p-4 font-semibold">{t("student")}</th>
                <th className="p-4 font-semibold">{t("day")}</th>
                <th className="p-4 font-semibold">{t("daysDone")}</th>
                <th className="p-4 font-semibold">{t("score")}</th>
                <th className="p-4 font-semibold">{t("accuracy")}</th>
                <th className="p-4 font-semibold">{t("weak")}</th>
                <th className="p-4 font-semibold">{t("lastActive")}</th>
                {d.assignments.length > 0 && <th className="p-4 font-semibold">{t("homework")}</th>}
                <th className="p-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {d.students.map((s) => {
                const ago = daysAgo(s.lastActive);
                const hwDone = s.homework.filter((h) => h.done).length;
                return (
                  <tr key={s.id}>
                    <td className="p-4">
                      <span className="block font-bold">{s.name || s.email.split("@")[0]}</span>
                      <span className="text-xs text-muted">{s.email}</span>
                    </td>
                    <td className="p-4 font-bold tabular-nums">{s.currentDay}</td>
                    <td className="p-4 tabular-nums">{s.completedDays.length} / 33</td>
                    <td className="p-4 tabular-nums">{s.avgScore != null ? `${s.avgScore}%` : "—"}</td>
                    <td className="p-4 tabular-nums">{s.accuracy != null ? `${s.accuracy}%` : "—"}</td>
                    <td className="p-4">{s.weak ? <span className="rounded-full bg-bad/10 px-2 py-0.5 text-xs font-semibold text-bad">{frameName(s.weak)}</span> : "—"}</td>
                    <td className="p-4">
                      {ago == null ? t("never") : ago === 0 ? trPhrase("Today", lang) : `${ago} ${trPhrase("days", lang)}`}
                      {(ago == null || ago >= 3) && <span className="block text-xs font-semibold text-bad">{t("inactive")}</span>}
                    </td>
                    {d.assignments.length > 0 && (
                      <td className="p-4 tabular-nums">
                        {hwDone} / {d.assignments.length}
                      </td>
                    )}
                    <td className="p-4 text-right">
                      <button type="button" className="text-xs text-muted underline hover:text-bad" onClick={() => confirm(t("removeConfirm")) && void run({ action: "remove", classId: id, userId: s.id })}>
                        {t("remove")}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      {/* homework */}
      <section className={`${card} p-6`}>
        <h2 className="text-xl font-bold">{t("giveHomework")}</h2>
        <form
          className="mt-4 grid gap-2 sm:grid-cols-[1fr_10rem_11rem]"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            void run({ action: "assign", classId: id, title: hw.title, day: hw.day ? Number(hw.day) : null, dueOn: hw.dueOn || null, note: hw.note }, () => setHw({ title: "", day: "", dueOn: "", note: "" }));
          }}
        >
          <input className={input} value={hw.title} onChange={(e) => setHw({ ...hw, title: e.target.value })} placeholder={t("hwTitle")} aria-label={t("hwTitle")} required maxLength={120} />
          <select className={input} value={hw.day} onChange={(e) => setHw({ ...hw, day: e.target.value, title: hw.title || (e.target.value ? `${t("day")} ${e.target.value}` : "") })} aria-label={t("hwDay")}>
            <option value="">{t("hwNoDay")}</option>
            {Array.from({ length: 33 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {t("day")} {i + 1}
              </option>
            ))}
          </select>
          <input type="date" className={input} value={hw.dueOn} onChange={(e) => setHw({ ...hw, dueOn: e.target.value })} aria-label={t("hwDue")} />
          <input className={`${input} sm:col-span-3`} value={hw.note} onChange={(e) => setHw({ ...hw, note: e.target.value })} placeholder={t("hwNote")} aria-label={t("hwNote")} maxLength={600} />
          <button type="submit" className={`${button("primary")} sm:w-fit`}>
            {t("hwAdd")}
          </button>
        </form>
        <ul className="mt-5 flex flex-col divide-y divide-line">
          {d.assignments.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="font-semibold">{a.title}</span>
              {a.due_on && (
                <span className="text-sm text-muted">
                  · {t("due")}: {new Date(a.due_on).toLocaleDateString(lang === "en" ? "en-GB" : lang)}
                </span>
              )}
              <span className="rounded-full bg-good/10 px-2 py-0.5 text-xs font-bold text-good">
                {a.doneCount} / {d.students.length} {t("hwDone")}
              </span>
              <button type="button" className="ml-auto text-xs text-muted underline hover:text-bad" onClick={() => void run({ action: "unassign", classId: id, assignmentId: a.id })}>
                {t("delete")}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <button
        type="button"
        className="w-fit text-sm text-muted underline hover:text-bad"
        onClick={() => confirm(t("archiveConfirm")) && void run({ action: "archive", classId: id }, () => router.push("/classes"))}
      >
        {t("archive")}
      </button>
    </div>
  );
}

/** /classes/class?id=… — reads the class id from the address. */
export function ClassDashboardFromQuery() {
  const id = useSearchParams().get("id") ?? "";
  return <ClassDashboard id={id} />;
}
