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
import { StructureGrid } from "./StructureGrid";
import { FRAME_IDS, TESTS, TOPICS, daysAgo, fmtDate, fmtMonth, input, testTitle, type Hw, type Kind, hwTitle } from "./shared";

type Student = {
  id: string;
  name: string;
  email: string;
  currentDay: number;
  completedDays: number[];
  avgScore: number | null;
  accuracy: number | null;
  weak: string | null;
  lastActive: string | null;
  homeworkDone: number;
  homeworkTotal: number;
  overdue: number;
  attendance: number | null;
  paidThisMonth: boolean;
  weekXp: number;
};
type Status = "present" | "late" | "absent";
type Data = {
  class: { id: string; name: string; code: string; fee: number; leaderboard: boolean };
  students: Student[];
  assignments: (Hw & { targetName: string | null; doneCount: number; total: number; min_correct: number })[];
  sessions: { id: string; held_on: string; topic: string; notes: string; attendance: Record<string, Status> }[];
  payments: { user_id: string; month: string; amount: number; paid_on: string }[];
  thisMonth: string;
  news: { id: string; body: string; created_at: string }[];
  grid: { frame: string; skill: string; ok: number; total: number; pct: number }[];
  hardest: { frame: string; pct: number; total: number }[];
};
type Tab = "students" | "map" | "homework" | "lessons" | "payments" | "news" | "settings";
const TABS: { id: Tab; key: keyof typeof CT }[] = [
  { id: "students", key: "tabStudents" },
  { id: "map", key: "tabMap" },
  { id: "homework", key: "tabHomework" },
  { id: "lessons", key: "tabLessons" },
  { id: "payments", key: "tabPayments" },
  { id: "news", key: "tabNews" },
  { id: "settings", key: "tabSettings" },
];
const today = () => new Date().toISOString().slice(0, 10);
const shiftMonth = (m: string, by: number) => {
  const d = new Date(m + "T00:00:00Z");
  d.setUTCMonth(d.getUTCMonth() + by);
  return d.toISOString().slice(0, 8) + "01";
};

export function ClassDashboard({ id }: { id: string }) {
  const lang = useLang();
  const router = useRouter();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const frameName = (f: string) => trPhrase(frameById(f as FrameId)?.name ?? f, lang);
  const [d, setD] = useState<Data | null>(null);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("students");
  const [copied, setCopied] = useState(false);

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

  const run = async (body: Record<string, unknown>, after?: (data?: Record<string, unknown>) => void) => {
    setErr("");
    setMsg("");
    setBusy(true);
    const r = await act(body);
    setBusy(false);
    if (!r.ok) return setErr(trPhrase(r.error ?? "", lang));
    after?.(r.data);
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

  const name = (s: { name: string; email: string }) => s.name || s.email.split("@")[0];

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

      <nav className="-mx-1 flex gap-1 overflow-x-auto border-b border-line pb-px" role="tablist">
        {TABS.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={`shrink-0 rounded-t-lg px-3 py-2 text-sm font-semibold ${tab === x.id ? "border-b-2 border-accent text-ink" : "text-muted hover:text-ink"}`}
          >
            {t(x.key)}
          </button>
        ))}
      </nav>

      {err && (
        <p role="alert" className="rounded-xl bg-bad/10 p-3 text-sm font-semibold text-bad">
          {err}
        </p>
      )}
      {msg && (
        <p role="status" className="rounded-xl bg-good/10 p-3 text-sm font-semibold text-good">
          {msg}
        </p>
      )}

      {tab === "students" && (
        <>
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
          <section className={`${card} overflow-x-auto p-0`}>
            {d.students.length === 0 ? (
              <p className="p-6 text-muted">{t("noStudents")}</p>
            ) : (
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="border-b border-line text-muted">
                  <tr>
                    <th className="p-3 font-semibold">{t("student")}</th>
                    <th className="p-3 font-semibold">{t("day")}</th>
                    <th className="p-3 font-semibold">{t("accuracy")}</th>
                    <th className="p-3 font-semibold">{t("weak")}</th>
                    <th className="p-3 font-semibold">{t("homework")}</th>
                    <th className="p-3 font-semibold">{t("attendance")}</th>
                    <th className="p-3 font-semibold">{t("weekXp")}</th>
                    <th className="p-3 font-semibold">{t("lastActive")}</th>
                    <th className="p-3 font-semibold">{fmtMonth(d.thisMonth, lang)}</th>
                    <th className="p-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {d.students.map((s) => {
                    const ago = daysAgo(s.lastActive);
                    return (
                      <tr key={s.id}>
                        <td className="p-3">
                          <Link href={`/classes/student?class=${id}&id=${s.id}`} className="block font-bold hover:underline">
                            {name(s)}
                          </Link>
                          <span className="text-xs text-muted">{s.email}</span>
                        </td>
                        <td className="p-3 tabular-nums">
                          <b>{s.currentDay}</b> <span className="text-xs text-muted">({s.completedDays.length}/33)</span>
                        </td>
                        <td className="p-3 tabular-nums">{s.accuracy != null ? `${s.accuracy}%` : "—"}</td>
                        <td className="p-3">
                          {s.weak ? <span className="rounded-full bg-bad/10 px-2 py-0.5 text-xs font-semibold text-bad">{frameName(s.weak)}</span> : "—"}
                        </td>
                        <td className="p-3 tabular-nums">
                          {s.homeworkTotal ? `${s.homeworkDone} / ${s.homeworkTotal}` : "—"}
                          {s.overdue > 0 && (
                            <span className="block text-xs font-semibold text-bad">
                              {s.overdue} {t("overdue")}
                            </span>
                          )}
                        </td>
                        <td className="p-3 tabular-nums">{s.attendance != null ? `${s.attendance}%` : "—"}</td>
                        <td className="p-3 tabular-nums">{s.weekXp}</td>
                        <td className="p-3">
                          {ago == null ? t("never") : ago === 0 ? trPhrase("Today", lang) : `${ago} ${trPhrase("days", lang)}`}
                          {(ago == null || ago >= 3) && <span className="block text-xs font-semibold text-bad">{t("inactive")}</span>}
                        </td>
                        <td className="p-3">
                          {s.paidThisMonth ? <span className="font-semibold text-good">✓ {t("paid")}</span> : <span className="text-muted">{t("unpaid")}</span>}
                        </td>
                        <td className="p-3 text-right">
                          <Link href={`/classes/student?class=${id}&id=${s.id}`} className={button("secondary", "sm")}>
                            {t("details")}
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}

      {tab === "map" && (
        <section className={`${card} p-5`}>
          <h2 className="text-xl font-bold">{t("tabMap")}</h2>
          <p className="mt-1 mb-4 text-sm text-ink-2">{t("mapLead")}</p>
          <StructureGrid grid={d.grid} />
        </section>
      )}

      {tab === "homework" && <HomeworkTab d={d} id={id} run={run} busy={busy} setMsg={setMsg} name={name} />}
      {tab === "lessons" && <LessonsTab d={d} id={id} run={run} busy={busy} name={name} />}
      {tab === "payments" && <PaymentsTab d={d} id={id} run={run} name={name} />}

      {tab === "news" && <NewsTab d={d} id={id} run={run} busy={busy} />}

      {tab === "settings" && (
        <SettingsTab
          d={d}
          id={id}
          run={run}
          busy={busy}
          onArchive={() => confirm(t("archiveConfirm")) && void run({ action: "archive", classId: id }, () => router.push("/classes"))}
        />
      )}
    </div>
  );
}

type Run = (body: Record<string, unknown>, after?: (data?: Record<string, unknown>) => void) => Promise<void>;
type NameFn = (s: { name: string; email: string }) => string;

function HomeworkTab({ d, id, run, busy, setMsg, name }: { d: Data; id: string; run: Run; busy: boolean; setMsg: (s: string) => void; name: NameFn }) {
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const frameName = (f: string) => trPhrase(frameById(f as FrameId)?.name ?? f, lang);
  const blank = { kind: "day" as Kind, title: "", day: "", frame: "", topicId: "", testId: "", minCorrect: "10", targetUser: "", dueOn: "", note: "" };
  const [hw, setHw] = useState(blank);
  const [smartDue, setSmartDue] = useState("");
  const autoTitle = (h: typeof hw) => {
    if (h.kind === "day" && h.day) return `${t("day")} ${h.day}`;
    if (h.kind === "structure" && h.frame) return `${CT.practise[lang]}: ${frameName(h.frame)}`;
    if (h.kind === "speaking" && h.topicId) return TOPICS.find((x) => x.id === h.topicId)?.title ?? "";
    if (h.kind === "test" && h.testId) return testTitle(h.testId, lang);
    return "";
  };
  const set = (patch: Partial<typeof hw>) => {
    const n = { ...hw, ...patch };
    const prevAuto = autoTitle(hw);
    if (!hw.title || hw.title === prevAuto) n.title = autoTitle(n);
    setHw(n);
  };
  const ready =
    hw.title.trim() &&
    (hw.kind === "custom" ||
      (hw.kind === "day" && hw.day) ||
      (hw.kind === "structure" && hw.frame) ||
      (hw.kind === "speaking" && hw.topicId) ||
      (hw.kind === "test" && hw.testId));

  return (
    <>
      <section className={`${card} border-accent/40 p-5`}>
        <h2 className="text-xl font-bold">✦ {t("smart")}</h2>
        <p className="mt-1 text-sm text-ink-2">{t("smartLead")}</p>
        <div className="mt-4 flex flex-wrap items-end gap-2">
          <label className="text-sm">
            <span className="mb-1 block font-semibold text-muted">{t("hwDue")}</span>
            <input type="date" className={`${input} w-44`} value={smartDue} onChange={(e) => setSmartDue(e.target.value)} />
          </label>
          <button
            type="button"
            disabled={busy || !d.students.length}
            className={button("primary")}
            onClick={() => void run({ action: "smartAssign", classId: id, dueOn: smartDue || null }, (r) => setMsg(`${r?.count ?? 0} ${t("smartDone")}`))}
          >
            {t("smartBtn")}
          </button>
        </div>
      </section>

      <section className={`${card} p-5`}>
        <h2 className="text-xl font-bold">{t("giveHomework")}</h2>
        <form
          className="mt-4 grid gap-2 sm:grid-cols-2"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (!ready) return;
            void run(
              {
                action: "assign",
                classId: id,
                title: hw.title,
                kind: hw.kind,
                day: hw.day ? Number(hw.day) : null,
                frame: hw.frame || null,
                topicId: hw.topicId || null,
                testId: hw.testId || null,
                minCorrect: Number(hw.minCorrect) || 10,
                targetUser: hw.targetUser || null,
                dueOn: hw.dueOn || null,
                note: hw.note,
              },
              () => setHw(blank),
            );
          }}
        >
          <label className="text-sm">
            <span className="mb-1 block font-semibold text-muted">{t("hwType")}</span>
            <select className={input} value={hw.kind} onChange={(e) => set({ kind: e.target.value as Kind })}>
              {(Object.keys(CT.kinds) as Kind[]).map((k) => (
                <option key={k} value={k}>
                  {CT.kinds[k][lang]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-semibold text-muted">{t("hwFor")}</span>
            <select className={input} value={hw.targetUser} onChange={(e) => set({ targetUser: e.target.value })}>
              <option value="">{t("everyone")}</option>
              {d.students.map((s) => (
                <option key={s.id} value={s.id}>
                  {name(s)}
                </option>
              ))}
            </select>
          </label>

          {hw.kind === "day" && (
            <select className={`${input} sm:col-span-2`} value={hw.day} onChange={(e) => set({ day: e.target.value })} aria-label={t("hwDay")} required>
              <option value="">{t("hwDay")}</option>
              {Array.from({ length: 33 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {t("day")} {i + 1}
                </option>
              ))}
            </select>
          )}
          {hw.kind === "structure" && (
            <>
              <select className={input} value={hw.frame} onChange={(e) => set({ frame: e.target.value })} aria-label={CT.kinds.structure[lang]} required>
                <option value="">{CT.kinds.structure[lang]}</option>
                {FRAME_IDS.map((f) => (
                  <option key={f} value={f}>
                    {frameName(f)}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-sm">
                <span className="font-semibold text-muted">{t("minCorrect")}</span>
                <input type="number" min={3} max={50} className={`${input} w-24`} value={hw.minCorrect} onChange={(e) => set({ minCorrect: e.target.value })} />
              </label>
            </>
          )}
          {hw.kind === "speaking" && (
            <select
              className={`${input} sm:col-span-2`}
              value={hw.topicId}
              onChange={(e) => set({ topicId: e.target.value })}
              aria-label={t("pickTopic")}
              required
            >
              <option value="">{t("pickTopic")}</option>
              {TOPICS.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title} · {x.level}
                </option>
              ))}
            </select>
          )}
          {hw.kind === "test" && (
            <select
              className={`${input} sm:col-span-2`}
              value={hw.testId}
              onChange={(e) => set({ testId: e.target.value })}
              aria-label={t("pickTest")}
              required
            >
              <option value="">{t("pickTest")}</option>
              {TESTS.map((x) => (
                <option key={x.id} value={x.id}>
                  {testTitle(x.id, lang)}
                </option>
              ))}
            </select>
          )}

          <input
            className={input}
            value={hw.title}
            onChange={(e) => setHw({ ...hw, title: e.target.value })}
            placeholder={t("hwTitle")}
            aria-label={t("hwTitle")}
            required
            maxLength={120}
          />
          <input type="date" className={input} value={hw.dueOn} onChange={(e) => setHw({ ...hw, dueOn: e.target.value })} aria-label={t("hwDue")} />
          <input
            className={`${input} sm:col-span-2`}
            value={hw.note}
            onChange={(e) => setHw({ ...hw, note: e.target.value })}
            placeholder={t("hwNote")}
            aria-label={t("hwNote")}
            maxLength={600}
          />
          <button type="submit" disabled={busy || !ready} className={`${button("primary")} sm:w-fit`}>
            {t("hwAdd")}
          </button>
        </form>
      </section>

      <section className={`${card} p-5`}>
        <h2 className="text-xl font-bold">{t("tabHomework")}</h2>
        {!d.assignments.length && <p className="mt-2 text-muted">{t("noHomework")}</p>}
        <ul className="mt-3 flex flex-col divide-y divide-line">
          {d.assignments.map((a) => {
            const overdue = a.due_on && a.due_on < today() && a.doneCount < a.total;
            return (
              <li key={a.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
                <span className="rounded-md bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted">{CT.kinds[a.kind][lang]}</span>
                <span className="font-semibold">{hwTitle(a, lang)}</span>
                {a.targetName && <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">{a.targetName}</span>}
                {a.due_on && (
                  <span className={`text-sm ${overdue ? "font-semibold text-bad" : "text-muted"}`}>
                    {t("due")}: {fmtDate(a.due_on, lang)}
                    {overdue ? ` · ${t("overdue")}` : ""}
                  </span>
                )}
                <span className="rounded-full bg-good/10 px-2 py-0.5 text-xs font-bold text-good">
                  {a.doneCount} / {a.total} {t("hwDone")}
                </span>
                <button
                  type="button"
                  className="ml-auto text-xs text-muted underline hover:text-bad"
                  onClick={() => void run({ action: "unassign", classId: id, assignmentId: a.id })}
                >
                  {t("delete")}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

function LessonsTab({ d, id, run, busy, name }: { d: Data; id: string; run: Run; busy: boolean; name: NameFn }) {
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const fresh = () => ({
    sessionId: null as string | null,
    heldOn: today(),
    topic: "",
    notes: "",
    attendance: Object.fromEntries(d.students.map((s) => [s.id, "present" as Status])) as Record<string, Status>,
  });
  const [f, setF] = useState(fresh);
  const [open, setOpen] = useState(false);
  const statuses: Status[] = ["present", "late", "absent"];
  const tone = { present: "bg-good/15 text-good", late: "bg-warn/15 text-ink", absent: "bg-bad/15 text-bad" };

  return (
    <>
      {!open ? (
        <button
          type="button"
          className={`${button("primary")} w-fit`}
          onClick={() => {
            setF(fresh());
            setOpen(true);
          }}
        >
          + {t("newLesson")}
        </button>
      ) : (
        <section className={`${card} p-5`}>
          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              void run({ action: "session", classId: id, ...f }, () => setOpen(false));
            }}
          >
            <div className="grid gap-2 sm:grid-cols-[11rem_1fr]">
              <input
                type="date"
                className={input}
                value={f.heldOn}
                onChange={(e) => setF({ ...f, heldOn: e.target.value })}
                aria-label={t("lessonDate")}
                required
              />
              <input
                className={input}
                value={f.topic}
                onChange={(e) => setF({ ...f, topic: e.target.value })}
                placeholder={t("lessonTopic")}
                aria-label={t("lessonTopic")}
                maxLength={160}
              />
            </div>
            <textarea
              className={`${input} h-24 py-2`}
              value={f.notes}
              onChange={(e) => setF({ ...f, notes: e.target.value })}
              placeholder={t("lessonNotes")}
              aria-label={t("lessonNotes")}
              maxLength={2000}
            />
            <ul className="flex flex-col divide-y divide-line rounded-xl border border-line">
              {d.students.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center gap-2 px-3 py-2">
                  <span className="mr-auto font-semibold">{name(s)}</span>
                  {statuses.map((st) => (
                    <button
                      key={st}
                      type="button"
                      aria-pressed={f.attendance[s.id] === st}
                      onClick={() => setF({ ...f, attendance: { ...f.attendance, [s.id]: st } })}
                      className={`rounded-lg px-3 py-1 text-sm font-semibold ${f.attendance[s.id] === st ? tone[st] : "text-muted hover:bg-surface-2"}`}
                    >
                      {t(st)}
                    </button>
                  ))}
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <button type="submit" disabled={busy} className={button("primary")}>
                {t("save")}
              </button>
              <button type="button" className={button("secondary")} onClick={() => setOpen(false)}>
                {t("cancel")}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className={`${card} p-5`}>
        {!d.sessions.length && <p className="text-muted">{t("noLessons")}</p>}
        <ul className="flex flex-col divide-y divide-line">
          {d.sessions.map((s) => {
            const vals = Object.values(s.attendance);
            const here = vals.filter((v) => v !== "absent").length;
            return (
              <li key={s.id} className="py-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-bold tabular-nums">{fmtDate(s.held_on, lang)}</span>
                  <span className="font-semibold">{s.topic || "—"}</span>
                  {!!vals.length && (
                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted">
                      {here} / {vals.length} {t("present").toLowerCase()}
                    </span>
                  )}
                  <span className="ml-auto flex gap-3">
                    <button
                      type="button"
                      className="text-xs text-muted underline"
                      onClick={() => {
                        setF({
                          sessionId: s.id,
                          heldOn: s.held_on,
                          topic: s.topic,
                          notes: s.notes,
                          attendance: { ...Object.fromEntries(d.students.map((x) => [x.id, "present" as Status])), ...s.attendance },
                        });
                        setOpen(true);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      {t("edit")}
                    </button>
                    <button
                      type="button"
                      className="text-xs text-muted underline hover:text-bad"
                      onClick={() => void run({ action: "deleteSession", classId: id, sessionId: s.id })}
                    >
                      {t("delete")}
                    </button>
                  </span>
                </div>
                {s.notes && <p className="mt-1 text-sm whitespace-pre-line text-ink-2">{s.notes}</p>}
                {vals.some((v) => v !== "present") && (
                  <p className="mt-1 text-xs text-muted">
                    {d.students
                      .filter((x) => s.attendance[x.id] && s.attendance[x.id] !== "present")
                      .map((x) => `${name(x)}: ${t(s.attendance[x.id])}`)
                      .join(", ")}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

function PaymentsTab({ d, id, run, name }: { d: Data; id: string; run: Run; name: NameFn }) {
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const [month, setMonth] = useState(d.thisMonth);
  const paid = d.payments.filter((p) => p.month === month);
  const collected = paid.reduce((n, p) => n + Number(p.amount), 0);
  return (
    <section className={`${card} p-5`}>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={button("secondary", "sm")} onClick={() => setMonth(shiftMonth(month, -1))} aria-label="‹">
          ‹
        </button>
        <h2 className="min-w-44 text-center text-xl font-bold capitalize">{fmtMonth(month, lang)}</h2>
        <button type="button" className={button("secondary", "sm")} onClick={() => setMonth(shiftMonth(month, 1))} aria-label="›">
          ›
        </button>
        <p className="ml-auto text-sm">
          {t("collected")}: <b className="tabular-nums">{collected} AZN</b> · {t("expected")}:{" "}
          <b className="tabular-nums">{d.class.fee * d.students.length} AZN</b>
        </p>
      </div>
      <ul className="mt-4 flex flex-col divide-y divide-line">
        {d.students.map((s) => {
          const p = paid.find((x) => x.user_id === s.id);
          return (
            <li key={s.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="mr-auto font-semibold">{name(s)}</span>
              {p ? (
                <>
                  <span className="font-semibold text-good">
                    ✓ {Number(p.amount)} AZN · {fmtDate(p.paid_on, lang)}
                  </span>
                  <button
                    type="button"
                    className="text-xs text-muted underline"
                    onClick={() => void run({ action: "unpay", classId: id, userId: s.id, month })}
                  >
                    {t("undo")}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className={button("secondary", "sm")}
                  onClick={() => void run({ action: "pay", classId: id, userId: s.id, month, amount: d.class.fee })}
                >
                  {t("markPaid")} · {d.class.fee} AZN
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-muted">{t("payNote")}</p>
    </section>
  );
}

function NewsTab({ d, id, run, busy }: { d: Data; id: string; run: Run; busy: boolean }) {
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const [body, setBody] = useState("");
  return (
    <section className={`${card} p-5`}>
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (body.trim()) void run({ action: "announce", classId: id, body }, () => setBody(""));
        }}
      >
        <textarea
          className={`${input} h-24 py-2`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t("newsPlaceholder")}
          aria-label={t("newsPlaceholder")}
          maxLength={1000}
        />
        <button type="submit" disabled={busy || !body.trim()} className={`${button("primary")} w-fit`}>
          {t("post")}
        </button>
      </form>
      {!d.news.length && <p className="mt-4 text-muted">{t("noNews")}</p>}
      <ul className="mt-4 flex flex-col divide-y divide-line">
        {d.news.map((n) => (
          <li key={n.id} className="flex gap-3 py-3">
            <div className="flex-1">
              <p className="text-xs text-muted">{fmtDate(n.created_at, lang)}</p>
              <p className="whitespace-pre-line">{n.body}</p>
            </div>
            <button
              type="button"
              className="self-start text-xs text-muted underline hover:text-bad"
              onClick={() => void run({ action: "unannounce", classId: id, id: n.id })}
            >
              {t("delete")}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SettingsTab({ d, id, run, busy, onArchive }: { d: Data; id: string; run: Run; busy: boolean; onArchive: () => void }) {
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const [s, setS] = useState({ name: d.class.name, fee: String(d.class.fee), leaderboard: d.class.leaderboard });
  return (
    <section className={`${card} p-5`}>
      <form
        className="grid max-w-md gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          void run({ action: "settings", classId: id, name: s.name, fee: Number(s.fee) || 0, leaderboard: s.leaderboard });
        }}
      >
        <label className="text-sm">
          <span className="mb-1 block font-semibold text-muted">{t("className")}</span>
          <input className={input} value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })} required maxLength={80} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-semibold text-muted">{t("fee")}</span>
          <input type="number" min={0} className={input} value={s.fee} onChange={(e) => setS({ ...s, fee: e.target.value })} />
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            className="size-5 accent-[var(--accent)]"
            checked={s.leaderboard}
            onChange={(e) => setS({ ...s, leaderboard: e.target.checked })}
          />
          {t("showBoard")}
        </label>
        <button type="submit" disabled={busy} className={`${button("primary")} w-fit`}>
          {t("save")}
        </button>
      </form>
      <hr className="my-6 border-line" />
      <button type="button" className="text-sm text-muted underline hover:text-bad" onClick={onArchive}>
        {t("archive")}
      </button>
    </section>
  );
}

/** /classes/class?id=… — reads the class id from the address. */
export function ClassDashboardFromQuery() {
  const id = useSearchParams().get("id") ?? "";
  return <ClassDashboard id={id} />;
}
