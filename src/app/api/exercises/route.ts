import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { exercisesForFrame, getExercise, getLesson } from "@/content/lessons";
import { canAccessDay, getViewer } from "@/lib/entitlements";

const Body = z.union([
  z.object({ ids: z.array(z.string().max(64)).max(60) }),
  z.object({ day: z.number().int().min(1).max(33) }),
  z.object({ frame: z.enum(["existence", "states", "actions", "modals", "possession", "passive"]) }),
]);

/** Returns exercise content for review sessions — only from days the viewer can access. */
export async function POST(req: NextRequest) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const viewer = await getViewer();
  if ("frame" in parsed.data) {
    // a structure session: 12 random exercises from days the viewer can open
    const pool = exercisesForFrame(parsed.data.frame).filter((x) => canAccessDay(x.day, viewer));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return NextResponse.json(
      { exercises: pool.slice(0, 12).map((x) => ({ ...x.exercise, day: x.day })) },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  }
  const ids =
    "ids" in parsed.data
      ? parsed.data.ids
      : (() => {
          const l = getLesson((parsed.data as { day: number }).day);
          return l ? [...l.practice, ...l.review].map((e) => e.id) : [];
        })();
  const out = ids
    .map((id) => getExercise(id))
    .filter((x): x is NonNullable<typeof x> => !!x && canAccessDay(x.day, viewer))
    .map((x) => ({ ...x.exercise, day: x.day }));
  return NextResponse.json({ exercises: out }, { headers: { "Cache-Control": "private, no-store" } });
}
