"use client";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useLearner } from "@/lib/learner/store";
import { useLang } from "@/lib/i18n/useLang";
import { trPhrase } from "@/lib/i18n/phrases";
import { button, card } from "@/components/ui/styles";
import { CT } from "./text";
import { act, getJSON } from "./api";
import { fmtDate, hwLink, type Hw, hwTitle } from "./shared";

type Role = "user" | "student" | "teacher" | "admin";
type Overview = {
  role: Role;
  application: { status: "pending" | "approved" | "rejected" } | null;
  studentClasses: {
    id: string;
    name: string;
    teacher: string;
    attendance: number | null;
    news: { id: string; body: string; created_at: string }[];
    leaderboard: { name: string; xp: number; me: boolean }[];
    assignments: (Hw & { personal: boolean; done: boolean; progress: string | null; overdue: boolean })[];
  }[];
  teacherClasses: { id: string; name: string; code: string; members: number }[];
};

const input = "h-12 w-full rounded-xl border border-line-strong bg-surface px-4 focus:border-accent focus:outline-none";

export function RoleBadge({ role }: { role: Role }) {
  const lang = useLang();
  const tone =
    role === "teacher"
      ? "bg-f-actions/15 text-f-actions"
      : role === "admin"
        ? "bg-bad/15 text-bad"
        : role === "student"
          ? "bg-accent/15 text-accent"
          : "bg-surface-2 text-muted";
  return <span className={`inline-flex rounded-full px-3 py-1 text-sm font-bold ${tone}`}>{CT.roles[role][lang]}</span>;
}

export function ClassesView() {
  const { user, hydrated } = useLearner();
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const [ov, setOv] = useState<Overview | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState("");
  const [className, setClassName] = useState("");
  const [app, setApp] = useState({ fullName: "", organisation: "", contact: "", message: "" });

  const load = useCallback(async () => {
    const r = await getJSON<Overview>("/api/classroom");
    if (r.data) setOv(r.data);
    else if (r.status !== 401) setErr(r.error ?? "");
  }, []);
  useEffect(() => {
    if (!user) return;
    let live = true;
    getJSON<Overview>("/api/classroom").then((r) => {
      if (!live) return;
      if (r.data) setOv(r.data);
      else if (r.status !== 401) setErr(r.error ?? "");
    });
    return () => {
      live = false;
    };
  }, [user]);

  const run = async (body: Record<string, unknown>, after?: () => void) => {
    setBusy(true);
    setErr("");
    const r = await act(body);
    setBusy(false);
    if (!r.ok) return setErr(trPhrase(r.error ?? "", lang));
    after?.();
    await load();
  };

  if (!hydrated) return null;
  if (!user)
    return (
      <div className="max-w-2xl">
        <h1 className="text-[2rem] font-extrabold tracking-[-0.03em]">{t("title")}</h1>
        <p className="mt-2 text-ink-2">{t("signIn")}</p>
        <Link href="/login?next=/classes" className={`${button("primary")} mt-6`}>
          {trPhrase("Sign in", lang)}
        </Link>
      </div>
    );

  const role = ov?.role ?? "user";
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <header>
        <h1 className="text-[2rem] font-extrabold tracking-[-0.03em]">{t("title")}</h1>
        <p className="mt-2 text-ink-2">{t("lead")}</p>
        <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-muted">
          {t("status")}: {ov && <RoleBadge role={role} />}
          {role === "admin" && (
            <Link href="/classes/admin" className="ml-2 text-accent underline">
              {t("admin")}
            </Link>
          )}
        </p>
      </header>

      {err && (
        <p role="alert" className="rounded-xl bg-bad/10 p-3 text-sm font-semibold text-bad">
          {err}
        </p>
      )}

      {/* teacher area */}
      {(role === "teacher" || role === "admin") && (
        <section className={`${card} p-6`} aria-labelledby="teaching">
          <h2 id="teaching" className="text-xl font-bold">
            {t("teaching")}
          </h2>
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              void run({ action: "create", name: className }, () => setClassName(""));
            }}
          >
            <input
              className={input}
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder={t("newClass")}
              aria-label={t("newClass")}
              maxLength={80}
              required
            />
            <button type="submit" disabled={busy} className={button("primary")}>
              {t("create")}
            </button>
          </form>
          <ul className="mt-5 flex flex-col divide-y divide-line">
            {ov?.teacherClasses.length === 0 && <li className="py-3 text-muted">{t("noClasses")}</li>}
            {ov?.teacherClasses.map((k) => (
              <li key={k.id} className="flex flex-wrap items-center gap-3 py-3">
                <span className="font-bold">{k.name}</span>
                <span className="rounded-lg bg-surface-2 px-2 py-1 font-mono text-sm font-bold tracking-widest">{k.code}</span>
                <span className="text-sm text-muted">
                  {k.members} {t("students")}
                </span>
                <Link href={`/classes/class?id=${k.id}`} className={`${button("secondary", "sm")} ml-auto`}>
                  {t("open")}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* join */}
      <section className={`${card} p-6`} aria-labelledby="join">
        <h2 id="join" className="text-xl font-bold">
          {t("join")}
        </h2>
        <p className="mt-1 text-sm text-ink-2">{t("joinHint")}</p>
        <form
          className="mt-4 flex flex-col gap-2 sm:flex-row"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            void run({ action: "join", code }, () => setCode(""));
          }}
        >
          <input
            className={`${input} font-mono text-lg font-bold uppercase tracking-[0.3em] sm:max-w-56`}
            value={code}
            onChange={(e) =>
              setCode(
                e.target.value
                  .toUpperCase()
                  .replace(/[^A-Z0-9]/g, "")
                  .slice(0, 6),
              )
            }
            placeholder="K7M2Q9"
            aria-label={t("code")}
            required
            minLength={6}
          />
          <button type="submit" disabled={busy || code.length !== 6} className={button("primary")}>
            {t("joinBtn")}
          </button>
        </form>
      </section>

      {/* student classes */}
      {!!ov?.studentClasses.length && (
        <section aria-labelledby="mine" className="flex flex-col gap-4">
          <h2 id="mine" className="text-xl font-bold">
            {t("myClasses")}
          </h2>
          {ov.studentClasses.map((k) => (
            <article key={k.id} className={`${card} p-6`}>
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="text-lg font-bold">{k.name}</h3>
                {k.teacher && (
                  <span className="text-sm text-muted">
                    · {t("teacherLabel")}: {k.teacher}
                  </span>
                )}
                <button
                  type="button"
                  className="ml-auto text-sm text-muted underline hover:text-bad"
                  onClick={() => confirm(t("leaveConfirm")) && void run({ action: "leave", classId: k.id })}
                >
                  {t("leave")}
                </button>
              </div>
              {k.news.length > 0 && (
                <div className="mt-4 rounded-xl border border-accent/30 bg-accent/5 p-3">
                  <h4 className="text-sm font-bold text-accent">{t("news")}</h4>
                  <ul className="mt-1 flex flex-col gap-2">
                    {k.news.slice(0, 3).map((n) => (
                      <li key={n.id} className="text-sm">
                        <span className="text-xs text-muted">{fmtDate(n.created_at, lang)} · </span>
                        <span className="whitespace-pre-line">{n.body}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <h4 className="mt-4 text-sm font-bold text-muted">{t("homework")}</h4>
              {k.assignments.length === 0 && <p className="mt-1 text-sm text-muted">{t("noHomework")}</p>}
              <ul className="mt-2 flex flex-col gap-2">
                {k.assignments.map((a) => {
                  const href = hwLink(a);
                  return (
                    <li key={a.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-surface-2 p-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${a.done ? "bg-good/15 text-good" : a.overdue ? "bg-bad/15 text-bad" : "bg-accent/15 text-accent"}`}
                      >
                        {a.done ? t("done") : a.overdue ? t("overdue") : t("todo")}
                      </span>
                      <span className="font-semibold">{hwTitle(a, lang)}</span>
                      {a.personal && <span className="text-xs font-semibold text-accent">{t("personal")}</span>}
                      {a.progress && !a.done && <span className="text-xs tabular-nums text-muted">{a.progress}</span>}
                      {a.due_on && (
                        <span className="text-sm text-muted">
                          · {t("due")}: {fmtDate(a.due_on, lang)}
                        </span>
                      )}
                      {a.note && <span className="w-full text-sm text-ink-2">{a.note}</span>}
                      {!a.done && href && (
                        <Link href={href} className={`${button("primary", "sm")} ml-auto`}>
                          {t("start")}
                        </Link>
                      )}
                      {a.kind === "custom" && (
                        <label className="ml-auto flex items-center gap-2 text-sm font-semibold">
                          <input
                            type="checkbox"
                            className="size-5"
                            checked={a.done}
                            disabled={busy}
                            onChange={(e) => void run({ action: "tick", assignmentId: a.id, done: e.target.checked })}
                          />
                          {t("markDone")}
                        </label>
                      )}
                    </li>
                  );
                })}
              </ul>
              {(k.leaderboard.length > 1 || k.attendance != null) && (
                <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto]">
                  {k.leaderboard.length > 1 && (
                    <div>
                      <h4 className="text-sm font-bold text-muted">{t("leaderboard")}</h4>
                      <ol className="mt-2 flex flex-col gap-1 text-sm">
                        {k.leaderboard.map((r, i) => (
                          <li key={i} className={`flex items-center gap-3 rounded-lg px-3 py-1.5 ${r.me ? "bg-accent/10 font-bold" : ""}`}>
                            <span className="w-5 text-right tabular-nums text-muted">{i + 1}</span>
                            <span className="flex-1">
                              {r.name}
                              {r.me && <span className="ml-1 text-xs text-accent">({t("you")})</span>}
                            </span>
                            <span className="tabular-nums">{r.xp} XP</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {k.attendance != null && (
                    <div className="self-start rounded-xl bg-surface-2 p-4 text-center">
                      <p className="text-xs font-semibold text-muted">{t("attendance")}</p>
                      <p className="text-2xl font-extrabold tabular-nums">{k.attendance}%</p>
                    </div>
                  )}
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      {/* teacher application */}
      {(role === "user" || role === "student") && (
        <section className={`${card} p-6`} aria-labelledby="apply">
          <h2 id="apply" className="text-xl font-bold">
            {t("areTeacher")}
          </h2>
          {ov?.application?.status === "pending" ? (
            <p className="mt-2 rounded-xl bg-accent/10 p-3 font-semibold text-accent">{t("pending")}</p>
          ) : (
            <>
              <p className="mt-1 text-sm text-ink-2">{t("applyLead")}</p>
              {ov?.application?.status === "rejected" && <p className="mt-2 text-sm text-bad">{t("rejected")}</p>}
              <form
                className="mt-4 grid gap-2 sm:grid-cols-2"
                onSubmit={(e: FormEvent) => {
                  e.preventDefault();
                  void run({ action: "apply", ...app });
                }}
              >
                <input
                  className={input}
                  value={app.fullName}
                  onChange={(e) => setApp({ ...app, fullName: e.target.value })}
                  placeholder={t("fullName")}
                  aria-label={t("fullName")}
                  required
                  minLength={2}
                  maxLength={120}
                />
                <input
                  className={input}
                  value={app.organisation}
                  onChange={(e) => setApp({ ...app, organisation: e.target.value })}
                  placeholder={t("organisation")}
                  aria-label={t("organisation")}
                  maxLength={160}
                />
                <input
                  className={`${input} sm:col-span-2`}
                  value={app.contact}
                  onChange={(e) => setApp({ ...app, contact: e.target.value })}
                  placeholder={t("contact")}
                  aria-label={t("contact")}
                  maxLength={120}
                />
                <textarea
                  className="min-h-24 w-full rounded-xl border border-line-strong bg-surface p-4 focus:border-accent focus:outline-none sm:col-span-2"
                  value={app.message}
                  onChange={(e) => setApp({ ...app, message: e.target.value })}
                  placeholder={t("message")}
                  aria-label={t("message")}
                  maxLength={1000}
                />
                <button type="submit" disabled={busy} className={`${button("primary")} sm:col-span-2 sm:w-fit`}>
                  {t("apply")}
                </button>
              </form>
            </>
          )}
        </section>
      )}
    </div>
  );
}
