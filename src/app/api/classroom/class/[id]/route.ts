import { NextResponse } from "next/server";
import { caller, isTeacher, ownsClass, people } from "@/lib/classroom/server";
import { assignmentDone, frameAccuracy, studentSummary, type Attempt, type Lesson } from "@/lib/classroom/stats";

/** GET /api/classroom/class/:id — the teacher's view of one class. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const c = await caller();
  if ("error" in c) return NextResponse.json({ error: c.error }, { status: c.status });
  const { admin, uid, role } = c;
  if (!isTeacher(role)) return NextResponse.json({ error: "Teachers only." }, { status: 403 });
  const k = await ownsClass(admin, uid, role, id);
  if (!k) return NextResponse.json({ error: "Not your class." }, { status: 404 });

  const { data: members } = await admin.from("class_members").select("user_id, joined_at").eq("class_id", id).order("joined_at");
  const ids = (members ?? []).map((m) => m.user_id);
  const since = new Date(Date.now() - 60 * 86_400_000).toISOString();
  const [{ data: lessons }, { data: attempts }, { data: activity }, { data: tasks }, who] = await Promise.all([
    ids.length ? admin.from("lesson_progress").select("user_id, day, status, best_score, completed_at").in("user_id", ids) : Promise.resolve({ data: [] as Lesson[] }),
    ids.length ? admin.from("exercise_attempts").select("user_id, frame, correct, created_at").in("user_id", ids).gte("created_at", since).limit(20000) : Promise.resolve({ data: [] as Attempt[] }),
    ids.length ? admin.from("activity_days").select("user_id, date").in("user_id", ids).order("date", { ascending: false }) : Promise.resolve({ data: [] as { user_id: string; date: string }[] }),
    admin.from("class_assignments").select("id, title, day, due_on, note, created_at").eq("class_id", id).order("created_at", { ascending: false }),
    people(admin, ids),
  ]);
  const last = new Map<string, string>();
  for (const a of activity ?? []) if (!last.has(a.user_id)) last.set(a.user_id, a.date);
  const students = ids.map((sid) => {
    const s = studentSummary(sid, (lessons ?? []) as Lesson[], (attempts ?? []) as Attempt[], last.get(sid) ?? null);
    return { id: sid, name: who.get(sid)?.name || "", email: who.get(sid)?.email || "", ...s, homework: (tasks ?? []).map((t) => ({ id: t.id, done: assignmentDone(s.completedDays, t.day) })) };
  });
  return NextResponse.json({
    class: { id: k.id, name: k.name, code: k.code },
    students,
    assignments: (tasks ?? []).map((t) => ({ ...t, doneCount: students.filter((s) => assignmentDone(s.completedDays, t.day)).length })),
    hardest: frameAccuracy((attempts ?? []) as Attempt[]).filter((f) => f.total >= 10).sort((a, b) => a.pct - b.pct).slice(0, 3),
  });
}
