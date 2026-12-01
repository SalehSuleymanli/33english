import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdminSupabase } from "@/lib/supabase/server";
import { allow, clientKey } from "@/lib/rate-limit";

const Body = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  plan: z.enum(["monthly", "annual"]),
  lang: z.string().max(8).optional(),
});

/** POST /api/waitlist — stores an email of someone who wants Premium before payments open. */
export async function POST(req: NextRequest) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  const admin = getAdminSupabase();
  if (!admin) return NextResponse.json({ error: "Not available right now." }, { status: 503 });
  if (!(await allow(admin, `waitlist:${clientKey(req)}`, 3600, 5))) return NextResponse.json({ error: "Too many tries. Wait a little and try again." }, { status: 429 });
  const { email, plan, lang } = parsed.data;
  const { error } = await admin.from("waitlist").upsert({ email, plan, lang: lang ?? null }, { onConflict: "email" });
  if (error) {
    console.error("[waitlist]", error.message);
    return NextResponse.json({ error: "Couldn't save your email. Try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
