import { NextResponse } from "next/server";
import { caller, isTeacher, ownsClass } from "@/lib/classroom/server";
import { loadClass, publicStudent } from "@/lib/classroom/load";
import { appliesTo } from "@/lib/classroom/stats";

/** GET /api/classroom/class/:id — the teacher's view of one class. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const c = await caller();
  if ("error" in c) return NextResponse.json({ error: c.error }, { status: c.status });
  if (!isTeacher(c.role)) return NextResponse.json({ error: "Teachers only." }, { status: 403 });
  if (!(await ownsClass(c.admin, c.uid, c.role, id))) return NextResponse.json({ error: "Not your class." }, { status: 404 });
  const d = await loadClass(c.admin, id);
  if (!d) return NextResponse.json({ error: "Not your class." }, { status: 404 });
  const name = new Map(d.students.map((s) => [s.id, s.name || s.email.split("@")[0]]));
  return NextResponse.json({
    class: { id: d.k.id, name: d.k.name, code: d.k.code, fee: Number(d.k.fee), leaderboard: d.k.leaderboard },
    students: d.students.map(publicStudent),
    assignments: d.assignments.map((a) => {
      const targets = d.students.filter((s) => appliesTo(a, s.id));
      return {
        ...a,
        targetName: a.target_user ? (name.get(a.target_user) ?? "") : null,
        doneCount: targets.filter((s) => s.homework.find((h) => h.id === a.id)?.done).length,
        total: targets.length,
      };
    }),
    sessions: d.sessions.map((s) => ({
      ...s,
      attendance: Object.fromEntries(d.attendance.filter((r) => r.session_id === s.id).map((r) => [r.user_id, r.status])),
    })),
    payments: d.payments,
    thisMonth: d.thisMonth,
    news: d.news,
    grid: d.grid,
    hardest: d.hardest,
  });
}
