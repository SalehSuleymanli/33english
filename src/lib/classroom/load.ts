import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { people } from "./server";
import {
  appliesTo,
  assignmentState,
  attendanceRate,
  frameAccuracy,
  isOverdue,
  monthOf,
  skillGrid,
  studentSummary,
  type AssignmentRow,
  type Attempt,
  type Lesson,
  type StudentFacts,
} from "./stats";

type Att = Attempt & { skill: string | null; answer: string; exercise_id: string };
const DAY = 86_400_000;

/** Everything about one class that the dashboards, the student page and the parent report need. */
export async function loadClass(admin: SupabaseClient, classId: string, opts: { only?: string } = {}) {
  const { data: k } = await admin.from("classes").select("id, name, code, teacher_id, fee, leaderboard, created_at").eq("id", classId).maybeSingle();
  if (!k) return null;
  const { data: members } = await admin.from("class_members").select("user_id, joined_at").eq("class_id", classId).order("joined_at");
  const all = (members ?? []).map((m) => m.user_id);
  const ids = opts.only ? all.filter((x) => x === opts.only) : all;
  const since = new Date(Date.now() - 90 * DAY).toISOString();
  const weekAgo = new Date(Date.now() - 7 * DAY).toISOString().slice(0, 10);
  const none = { data: [] as never[] };
  const q = <T>(p: PromiseLike<{ data: T[] | null }>) => p.then((r) => ({ data: (r.data ?? []) as T[] }));
  const [lessons, attempts, activity, assignments, ticks, speaking, tests, sessions, payments, news, xp, who] = await Promise.all([
    ids.length ? q<Lesson>(admin.from("lesson_progress").select("user_id, day, status, best_score, completed_at").in("user_id", ids)) : none,
    ids.length
      ? q<Att>(
          admin
            .from("exercise_attempts")
            .select("user_id, frame, skill, correct, answer, exercise_id, created_at")
            .in("user_id", ids)
            .gte("created_at", since)
            .order("created_at", { ascending: false })
            .limit(30000),
        )
      : none,
    ids.length
      ? q<{ user_id: string; date: string }>(admin.from("activity_days").select("user_id, date").in("user_id", ids).gte("date", since.slice(0, 10)))
      : none,
    q<AssignmentRow & { title: string; note: string }>(
      admin
        .from("class_assignments")
        .select("id, title, note, kind, day, frame, topic_id, test_id, min_correct, target_user, due_on, created_at")
        .eq("class_id", classId)
        .order("created_at", { ascending: false }),
    ),
    ids.length ? q<{ assignment_id: string; user_id: string }>(admin.from("class_assignment_done").select("assignment_id, user_id").in("user_id", ids)) : none,
    ids.length ? q<{ user_id: string; topic_id: string }>(admin.from("speaking_progress").select("user_id, topic_id").in("user_id", ids)) : none,
    ids.length
      ? q<{ user_id: string; test_id: string; percent: number; created_at: string }>(
          admin.from("test_attempts").select("user_id, test_id, percent, created_at").in("user_id", ids),
        )
      : none,
    q<{ id: string; held_on: string; topic: string; notes: string }>(
      admin.from("class_sessions").select("id, held_on, topic, notes").eq("class_id", classId).order("held_on", { ascending: false }).limit(60),
    ),
    q<{ user_id: string; month: string; amount: number; paid_on: string; note: string }>(
      admin.from("class_payments").select("user_id, month, amount, paid_on, note").eq("class_id", classId),
    ),
    q<{ id: string; body: string; created_at: string }>(
      admin.from("class_announcements").select("id, body, created_at").eq("class_id", classId).order("created_at", { ascending: false }).limit(20),
    ),
    ids.length ? q<{ user_id: string; xp: number }>(admin.from("xp_events").select("user_id, xp").in("user_id", ids).gte("local_date", weekAgo)) : none,
    people(admin, ids),
  ]);
  const sessionIds = sessions.data.map((s) => s.id);
  const att = sessionIds.length ? ((await admin.from("class_attendance").select("session_id, user_id, status").in("session_id", sessionIds)).data ?? []) : [];

  const thisMonth = monthOf();
  const students = ids.map((uid) => {
    const mine = attempts.data.filter((a) => a.user_id === uid);
    const days = activity.data
      .filter((a) => a.user_id === uid)
      .map((a) => a.date)
      .sort()
      .reverse();
    const s = studentSummary(uid, lessons.data, mine, days[0] ?? null);
    const facts: StudentFacts = {
      completedDays: s.completedDays,
      attempts: mine,
      speakingTopics: speaking.data.filter((x) => x.user_id === uid).map((x) => x.topic_id),
      tests: tests.data.filter((x) => x.user_id === uid),
      ticked: ticks.data.filter((x) => x.user_id === uid).map((x) => x.assignment_id),
    };
    const homework = assignments.data
      .filter((a) => appliesTo(a, uid))
      .map((a) => {
        const st = assignmentState(a, facts);
        return { id: a.id, ...st, overdue: isOverdue(a.due_on, st.done) };
      });
    const myAtt = att.filter((r) => r.user_id === uid) as { status: "present" | "late" | "absent" }[];
    return {
      id: uid,
      name: who.get(uid)?.name || "",
      email: who.get(uid)?.email || "",
      ...s,
      homework,
      homeworkDone: homework.filter((h) => h.done).length,
      homeworkTotal: homework.length,
      overdue: homework.filter((h) => h.overdue).length,
      attendance: attendanceRate(myAtt),
      paidThisMonth: payments.data.some((p) => p.user_id === uid && p.month === thisMonth),
      weekXp: xp.data.filter((x) => x.user_id === uid).reduce((n, x) => n + x.xp, 0),
      activeDays: days,
      facts,
      attempts: mine,
    };
  });
  return {
    k,
    students,
    assignments: assignments.data,
    sessions: sessions.data,
    attendance: att,
    payments: payments.data,
    news: news.data,
    attempts: attempts.data,
    thisMonth,
    grid: skillGrid(attempts.data),
    hardest: frameAccuracy(attempts.data)
      .filter((f) => f.total >= 10)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 3),
  };
}

/** A student row without the raw data the browser doesn't need. */
export function publicStudent<T extends { facts: unknown; attempts: unknown; activeDays: unknown }>(s: T): Omit<T, "facts" | "attempts" | "activeDays"> {
  const o: Partial<T> = { ...s };
  delete o.facts;
  delete o.attempts;
  delete o.activeDays;
  return o as Omit<T, "facts" | "attempts" | "activeDays">;
}
