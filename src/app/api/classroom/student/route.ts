import { NextResponse, type NextRequest } from "next/server";
import { caller, isTeacher, ownsClass } from "@/lib/classroom/server";
import { loadClass, publicStudent } from "@/lib/classroom/load";
import { describeExercise } from "@/lib/classroom/mistakes";
import { skillGrid } from "@/lib/classroom/stats";

/** GET /api/classroom/student?class=…&id=… — one student, in detail, for their teacher. */
export async function GET(req: NextRequest) {
  const classId = req.nextUrl.searchParams.get("class") ?? "";
  const uid = req.nextUrl.searchParams.get("id") ?? "";
  const c = await caller();
  if ("error" in c) return NextResponse.json({ error: c.error }, { status: c.status });
  if (!isTeacher(c.role)) return NextResponse.json({ error: "Teachers only." }, { status: 403 });
  if (!/^[0-9a-f-]{36}$/i.test(classId) || !/^[0-9a-f-]{36}$/i.test(uid) || !(await ownsClass(c.admin, c.uid, c.role, classId)))
    return NextResponse.json({ error: "Not your class." }, { status: 404 });
  const d = await loadClass(c.admin, classId, { only: uid });
  const s = d?.students[0];
  if (!d || !s) return NextResponse.json({ error: "Not your class." }, { status: 404 });
  const mistakes = s.attempts
    .filter((a) => !a.correct)
    .slice(0, 40)
    .map((a) => ({ ...(describeExercise(a.exercise_id) ?? { prompt: "", model: "", day: null }), at: a.created_at, answer: a.answer, frame: a.frame }))
    .filter((m) => m.prompt);
  const { data: links } = await c.admin
    .from("class_report_links")
    .select("token, created_at")
    .eq("class_id", classId)
    .eq("user_id", uid)
    .eq("revoked", false)
    .order("created_at", { ascending: false })
    .limit(1);
  const attempts = s.attempts;
  return NextResponse.json({
    class: { id: d.k.id, name: d.k.name, fee: Number(d.k.fee) },
    student: { ...publicStudent(s), activeDays: s.activeDays },
    grid: skillGrid(attempts),
    mistakes,
    assignments: d.assignments.filter((a) => !a.target_user || a.target_user === uid),
    sessions: d.sessions.map((x) => ({
      id: x.id,
      held_on: x.held_on,
      topic: x.topic,
      status: (d.attendance.find((r) => r.session_id === x.id && r.user_id === uid)?.status as string) ?? null,
    })),
    payments: d.payments.filter((p) => p.user_id === uid).sort((a, b) => b.month.localeCompare(a.month)),
    report: links?.[0]?.token ?? null,
  });
}
