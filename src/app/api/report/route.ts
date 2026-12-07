import { NextResponse, type NextRequest } from "next/server";
import { getAdminSupabase } from "@/lib/supabase/server";
import { loadClass } from "@/lib/classroom/load";
import { frameAccuracy } from "@/lib/classroom/stats";
import { allow, clientKey } from "@/lib/rate-limit";

/** GET /api/report?t=… — the read-only progress report a teacher shares with a parent. No sign-in. */
export async function GET(req: NextRequest) {
  const t = req.nextUrl.searchParams.get("t") ?? "";
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(t)) return NextResponse.json({ error: "Invalid link." }, { status: 404 });
  const admin = getAdminSupabase();
  if (!admin) return NextResponse.json({ error: "Not available right now." }, { status: 503 });
  if (!(await allow(admin, `report:${clientKey(req)}`, 3600, 120))) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  const { data: link } = await admin.from("class_report_links").select("class_id, user_id, revoked").eq("token", t).maybeSingle();
  if (!link || link.revoked) return NextResponse.json({ error: "This report link is no longer active." }, { status: 404 });
  const d = await loadClass(admin, link.class_id, { only: link.user_id });
  const s = d?.students[0];
  if (!d || !s) return NextResponse.json({ error: "This report link is no longer active." }, { status: 404 });
  const acc = frameAccuracy(s.attempts).filter((f) => f.total >= 5);
  return NextResponse.json(
    {
      student: s.name || s.email.split("@")[0],
      className: d.k.name,
      currentDay: s.currentDay,
      completed: s.completedDays.length,
      avgScore: s.avgScore,
      accuracy: s.accuracy,
      strong: acc.filter((f) => f.pct >= 80).map((f) => f.frame),
      weak: acc.filter((f) => f.pct < 70).map((f) => f.frame),
      attendance: s.attendance,
      homeworkDone: s.homeworkDone,
      homeworkTotal: s.homeworkTotal,
      lastActive: s.lastActive,
      activeDays30: s.activeDays.filter((x) => x >= new Date(Date.now() - 30 * 86_400_000).toISOString().slice(0, 10)).length,
      generatedAt: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
