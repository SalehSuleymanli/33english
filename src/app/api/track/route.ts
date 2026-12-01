import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdminSupabase } from "@/lib/supabase/server";
import { allow, clientKey } from "@/lib/rate-limit";
import { FUNNEL_EVENTS } from "@/lib/analytics/events";

const Body = z.object({
  event: z.enum(FUNNEL_EVENTS),
  day: z.number().int().min(0).max(33),
  id: z.string().uuid(),
});

/** POST /api/track — counts one funnel event for one anonymous device. Duplicates are ignored. */
export async function POST(req: NextRequest) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new NextResponse(null, { status: 204 });
  const admin = getAdminSupabase();
  if (!admin) return new NextResponse(null, { status: 204 });
  if (!(await allow(admin, `track:${clientKey(req)}`, 3600, 300))) return new NextResponse(null, { status: 204 });
  const { event, day, id } = parsed.data;
  const { error } = await admin.from("funnel_events").upsert({ anon_id: id, event, day }, { onConflict: "anon_id,event,day", ignoreDuplicates: true });
  if (error && !/does not exist|schema cache/i.test(error.message)) console.error("[track]", error.message);
  return new NextResponse(null, { status: 204 });
}
