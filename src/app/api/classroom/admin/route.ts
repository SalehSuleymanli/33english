import { NextResponse } from "next/server";
import { caller } from "@/lib/classroom/server";

/** GET /api/classroom/admin — teacher applications, for the owner only. */
export async function GET() {
  const c = await caller();
  if ("error" in c) return NextResponse.json({ error: c.error }, { status: c.status });
  if (c.role !== "admin") return NextResponse.json({ error: "Admin only." }, { status: 403 });
  const { data } = await c.admin
    .from("teacher_applications")
    .select("user_id, full_name, organisation, contact, message, status, created_at, decided_at")
    .order("created_at", { ascending: false })
    .limit(200);
  const emails = new Map<string, string>();
  await Promise.all((data ?? []).map(async (a) => emails.set(a.user_id, (await c.admin.auth.admin.getUserById(a.user_id)).data.user?.email ?? "")));
  return NextResponse.json({ applications: (data ?? []).map((a) => ({ ...a, email: emails.get(a.user_id) ?? "" })) });
}
