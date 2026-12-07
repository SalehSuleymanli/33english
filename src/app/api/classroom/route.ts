import { NextResponse } from "next/server";
import { z } from "zod";
import { randomBytes } from "node:crypto";
import { caller, isTeacher, newClassCode, people, refreshStudentRole, setRole, ownsClass } from "@/lib/classroom/server";
import { loadClass } from "@/lib/classroom/load";
import { weakestStructure } from "@/lib/classroom/stats";
import { frameById } from "@/content/frames";
import type { FrameId } from "@/content/types";
import { allow } from "@/lib/rate-limit";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** GET /api/classroom — your status, your classes (as student or teacher) and your teacher application. */
export async function GET() {
  const c = await caller();
  if ("error" in c) return fail(c.error, c.status);
  const { admin, uid, role } = c;
  const [{ data: app }, { data: memberships }, { data: own }] = await Promise.all([
    admin.from("teacher_applications").select("status, created_at").eq("user_id", uid).maybeSingle(),
    admin.from("class_members").select("class_id, joined_at").eq("user_id", uid),
    isTeacher(role)
      ? admin.from("classes").select("id, name, code, created_at").eq("teacher_id", uid).eq("archived", false).order("created_at")
      : Promise.resolve({ data: [] as { id: string; name: string; code: string; created_at: string }[] }),
  ]);
  const classIds = (memberships ?? []).map((m) => m.class_id);
  const [{ data: joined }, counts] = await Promise.all([
    classIds.length
      ? admin.from("classes").select("id, name, teacher_id, leaderboard").in("id", classIds).eq("archived", false)
      : Promise.resolve({ data: [] as { id: string; name: string; teacher_id: string; leaderboard: boolean }[] }),
    Promise.all(
      (own ?? []).map(
        async (k) => [k.id, (await admin.from("class_members").select("user_id", { count: "exact", head: true }).eq("class_id", k.id)).count ?? 0] as const,
      ),
    ),
  ]);
  const teachers = await people(admin, [...new Set((joined ?? []).map((j) => j.teacher_id))]);
  const memberCount = new Map(counts);
  const studentClasses = await Promise.all(
    (joined ?? []).map(async (k) => {
      const d = await loadClass(admin, k.id, { only: uid });
      const me = d?.students[0];
      let board: { name: string; xp: number; me: boolean }[] = [];
      if (k.leaderboard) {
        const { data: mem } = await admin.from("class_members").select("user_id").eq("class_id", k.id);
        const ids = (mem ?? []).map((m) => m.user_id);
        const weekAgo = new Date(Date.now() - 7 * 86_400_000).toISOString().slice(0, 10);
        const [{ data: xp }, names] = await Promise.all([
          ids.length
            ? admin.from("xp_events").select("user_id, xp").in("user_id", ids).gte("local_date", weekAgo)
            : Promise.resolve({ data: [] as { user_id: string; xp: number }[] }),
          people(admin, ids),
        ]);
        board = ids
          .map((id) => ({
            name: (names.get(id)?.name || names.get(id)?.email.split("@")[0] || "—").split(" ")[0],
            xp: (xp ?? []).filter((x) => x.user_id === id).reduce((n, x) => n + x.xp, 0),
            me: id === uid,
          }))
          .sort((a, b) => b.xp - a.xp)
          .slice(0, 10);
      }
      return {
        id: k.id,
        name: k.name,
        teacher: teachers.get(k.teacher_id)?.name || "",
        news: (d?.news ?? []).slice(0, 5),
        attendance: me?.attendance ?? null,
        leaderboard: board,
        assignments: (d?.assignments ?? [])
          .filter((a) => !a.target_user || a.target_user === uid)
          .map((a) => {
            const st = me?.homework.find((h) => h.id === a.id);
            return {
              id: a.id,
              title: a.title,
              note: a.note,
              kind: a.kind,
              day: a.day,
              frame: a.frame,
              topic_id: a.topic_id,
              test_id: a.test_id,
              due_on: a.due_on,
              personal: !!a.target_user,
              done: st?.done ?? false,
              progress: st?.progress ?? null,
              overdue: st?.overdue ?? false,
            };
          }),
      };
    }),
  );
  return NextResponse.json({
    role,
    application: app ?? null,
    studentClasses,
    teacherClasses: (own ?? []).map((k) => ({ ...k, members: memberCount.get(k.id) ?? 0 })),
  });
}

const Body = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("join"),
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z0-9]{6}$/),
  }),
  z.object({ action: z.literal("leave"), classId: z.string().uuid() }),
  z.object({
    action: z.literal("apply"),
    fullName: z.string().trim().min(2).max(120),
    organisation: z.string().trim().max(160).default(""),
    contact: z.string().trim().max(120).default(""),
    message: z.string().trim().max(1000).default(""),
  }),
  z.object({ action: z.literal("create"), name: z.string().trim().min(1).max(80) }),
  z.object({
    action: z.literal("assign"),
    classId: z.string().uuid(),
    title: z.string().trim().min(1).max(120),
    kind: z.enum(["day", "structure", "speaking", "test", "custom"]).default("day"),
    day: z.number().int().min(1).max(33).nullable().default(null),
    frame: z.enum(["existence", "states", "actions", "modals", "possession", "passive"]).nullable().default(null),
    topicId: z.string().max(60).nullable().default(null),
    testId: z.string().max(60).nullable().default(null),
    minCorrect: z.number().int().min(3).max(50).default(10),
    targetUser: z.string().uuid().nullable().default(null),
    dueOn: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .nullable(),
    note: z.string().trim().max(600).default(""),
  }),
  z.object({
    action: z.literal("smartAssign"),
    classId: z.string().uuid(),
    dueOn: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .nullable(),
    minCorrect: z.number().int().min(3).max(50).default(10),
  }),
  z.object({ action: z.literal("tick"), assignmentId: z.string().uuid(), done: z.boolean() }),
  z.object({
    action: z.literal("session"),
    classId: z.string().uuid(),
    sessionId: z.string().uuid().nullable().default(null),
    heldOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    topic: z.string().trim().max(160).default(""),
    notes: z.string().trim().max(2000).default(""),
    attendance: z.record(z.string().uuid(), z.enum(["present", "late", "absent"])).default({}),
  }),
  z.object({ action: z.literal("deleteSession"), classId: z.string().uuid(), sessionId: z.string().uuid() }),
  z.object({
    action: z.literal("pay"),
    classId: z.string().uuid(),
    userId: z.string().uuid(),
    month: z.string().regex(/^\d{4}-\d{2}-01$/),
    amount: z.number().min(0).max(100000),
    note: z.string().trim().max(200).default(""),
  }),
  z.object({ action: z.literal("unpay"), classId: z.string().uuid(), userId: z.string().uuid(), month: z.string().regex(/^\d{4}-\d{2}-01$/) }),
  z.object({ action: z.literal("announce"), classId: z.string().uuid(), body: z.string().trim().min(1).max(1000) }),
  z.object({ action: z.literal("unannounce"), classId: z.string().uuid(), id: z.string().uuid() }),
  z.object({
    action: z.literal("settings"),
    classId: z.string().uuid(),
    name: z.string().trim().min(1).max(80).optional(),
    fee: z.number().min(0).max(100000).optional(),
    leaderboard: z.boolean().optional(),
  }),
  z.object({ action: z.literal("reportLink"), classId: z.string().uuid(), userId: z.string().uuid() }),
  z.object({ action: z.literal("revokeReport"), classId: z.string().uuid(), userId: z.string().uuid() }),
  z.object({ action: z.literal("unassign"), classId: z.string().uuid(), assignmentId: z.string().uuid() }),
  z.object({ action: z.literal("remove"), classId: z.string().uuid(), userId: z.string().uuid() }),
  z.object({ action: z.literal("archive"), classId: z.string().uuid() }),
  z.object({ action: z.literal("decide"), userId: z.string().uuid(), approve: z.boolean() }),
]);

/** POST /api/classroom — every classroom change goes through here, checked on the server. */
export async function POST(req: Request) {
  const c = await caller();
  if ("error" in c) return fail(c.error, c.status);
  const { admin, uid, role } = c;
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("Check the form and try again.");
  const b = parsed.data;
  if (!(await allow(admin, `classroom:${uid}`, 3600, 120))) return fail("Too many requests. Try again later.", 429);

  switch (b.action) {
    case "join": {
      if (!(await allow(admin, `classroom-join:${uid}`, 3600, 10))) return fail("Too many tries. Wait an hour and try again.", 429);
      const { data: k } = await admin.from("classes").select("id, teacher_id, archived").eq("code", b.code).maybeSingle();
      if (!k || k.archived) return fail("No class with this code. Check it with your teacher.", 404);
      if (k.teacher_id === uid) return fail("This is your own class.");
      const { error } = await admin.from("class_members").upsert({ class_id: k.id, user_id: uid }, { onConflict: "class_id,user_id", ignoreDuplicates: true });
      if (error) return fail("Couldn't join. Try again.", 500);
      if (role === "user") await setRole(admin, uid, "student");
      return NextResponse.json({ ok: true });
    }
    case "leave": {
      await admin.from("class_members").delete().eq("class_id", b.classId).eq("user_id", uid);
      await refreshStudentRole(admin, uid);
      return NextResponse.json({ ok: true });
    }
    case "apply": {
      if (isTeacher(role)) return fail("You are already a teacher.");
      const { data: prev } = await admin.from("teacher_applications").select("status").eq("user_id", uid).maybeSingle();
      if (prev?.status === "pending") return fail("Your application is already being reviewed.");
      const { error } = await admin
        .from("teacher_applications")
        .upsert(
          {
            user_id: uid,
            full_name: b.fullName,
            organisation: b.organisation,
            contact: b.contact,
            message: b.message,
            status: "pending",
            created_at: new Date().toISOString(),
            decided_at: null,
          },
          { onConflict: "user_id" },
        );
      if (error) return fail("Couldn't send the application. Try again.", 500);
      return NextResponse.json({ ok: true });
    }
    case "create": {
      if (!isTeacher(role)) return fail("Only approved teachers can create classes.", 403);
      const { count } = await admin.from("classes").select("id", { count: "exact", head: true }).eq("teacher_id", uid).eq("archived", false);
      if ((count ?? 0) >= 30) return fail("You already have 30 classes. Archive one first.");
      for (let i = 0; i < 5; i++) {
        const { data, error } = await admin.from("classes").insert({ teacher_id: uid, name: b.name, code: newClassCode() }).select("id, code").single();
        if (!error) return NextResponse.json({ ok: true, class: data });
        if (!/duplicate|unique/i.test(error.message)) return fail("Couldn't create the class.", 500);
      }
      return fail("Couldn't create the class. Try again.", 500);
    }
    case "assign": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      if (b.targetUser) {
        const { data: m } = await admin.from("class_members").select("user_id").eq("class_id", b.classId).eq("user_id", b.targetUser).maybeSingle();
        if (!m) return fail("This student isn't in the class.");
      }
      const { error } = await admin.from("class_assignments").insert({
        class_id: b.classId,
        title: b.title,
        kind: b.kind,
        day: b.kind === "day" ? b.day : null,
        frame: b.kind === "structure" ? b.frame : null,
        topic_id: b.kind === "speaking" ? b.topicId : null,
        test_id: b.kind === "test" ? b.testId : null,
        min_correct: b.minCorrect,
        target_user: b.targetUser,
        due_on: b.dueOn,
        note: b.note,
      });
      if (error) return fail("Couldn't save the homework.", 500);
      return NextResponse.json({ ok: true });
    }
    case "unassign": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      await admin.from("class_assignments").delete().eq("id", b.assignmentId).eq("class_id", b.classId);
      return NextResponse.json({ ok: true });
    }
    case "remove": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      await admin.from("class_members").delete().eq("class_id", b.classId).eq("user_id", b.userId);
      await refreshStudentRole(admin, b.userId);
      return NextResponse.json({ ok: true });
    }
    case "archive": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      const { data: members } = await admin.from("class_members").select("user_id").eq("class_id", b.classId);
      await admin.from("classes").update({ archived: true }).eq("id", b.classId);
      await admin.from("class_members").delete().eq("class_id", b.classId);
      await Promise.all((members ?? []).map((m) => refreshStudentRole(admin, m.user_id)));
      return NextResponse.json({ ok: true });
    }
    case "smartAssign": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      const d = await loadClass(admin, b.classId);
      if (!d) return fail("Not your class.", 403);
      const rows = d.students
        .map((s) => ({ s, frame: weakestStructure(s.attempts) }))
        .filter((x) => x.frame)
        .map((x) => ({
          class_id: b.classId,
          title: `Practice: ${frameById(x.frame as FrameId)?.name ?? x.frame}`,
          kind: "structure",
          frame: x.frame,
          min_correct: b.minCorrect,
          target_user: x.s.id,
          due_on: b.dueOn,
          note: "",
        }));
      if (!rows.length) return fail("Not enough answers yet to find weak structures. Try again after a few lessons.");
      const { error } = await admin.from("class_assignments").insert(rows);
      if (error) return fail("Couldn't save the homework.", 500);
      return NextResponse.json({ ok: true, count: rows.length });
    }
    case "tick": {
      const { data: a } = await admin.from("class_assignments").select("id, class_id, kind, target_user").eq("id", b.assignmentId).maybeSingle();
      if (!a || a.kind !== "custom" || (a.target_user && a.target_user !== uid)) return fail("Not found.", 404);
      const { data: m } = await admin.from("class_members").select("user_id").eq("class_id", a.class_id).eq("user_id", uid).maybeSingle();
      if (!m) return fail("Not found.", 404);
      if (b.done)
        await admin
          .from("class_assignment_done")
          .upsert({ assignment_id: a.id, user_id: uid }, { onConflict: "assignment_id,user_id", ignoreDuplicates: true });
      else await admin.from("class_assignment_done").delete().eq("assignment_id", a.id).eq("user_id", uid);
      return NextResponse.json({ ok: true });
    }
    case "session": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      let sid = b.sessionId;
      if (sid) {
        const { error } = await admin
          .from("class_sessions")
          .update({ held_on: b.heldOn, topic: b.topic, notes: b.notes })
          .eq("id", sid)
          .eq("class_id", b.classId);
        if (error) return fail("Couldn't save the lesson.", 500);
      } else {
        const { data, error } = await admin
          .from("class_sessions")
          .insert({ class_id: b.classId, held_on: b.heldOn, topic: b.topic, notes: b.notes })
          .select("id")
          .single();
        if (error || !data) return fail("Couldn't save the lesson.", 500);
        sid = data.id;
      }
      const { data: mem } = await admin.from("class_members").select("user_id").eq("class_id", b.classId);
      const members = new Set((mem ?? []).map((m) => m.user_id));
      const rows = Object.entries(b.attendance)
        .filter(([u]) => members.has(u))
        .map(([u, status]) => ({ session_id: sid, user_id: u, status }));
      if (rows.length) await admin.from("class_attendance").upsert(rows, { onConflict: "session_id,user_id" });
      return NextResponse.json({ ok: true, id: sid });
    }
    case "deleteSession": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      await admin.from("class_sessions").delete().eq("id", b.sessionId).eq("class_id", b.classId);
      return NextResponse.json({ ok: true });
    }
    case "pay":
    case "unpay": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      if (b.action === "pay") {
        const { error } = await admin
          .from("class_payments")
          .upsert(
            { class_id: b.classId, user_id: b.userId, month: b.month, amount: b.amount, note: b.note, paid_on: new Date().toISOString().slice(0, 10) },
            { onConflict: "class_id,user_id,month" },
          );
        if (error) return fail("Couldn't save the payment.", 500);
      } else await admin.from("class_payments").delete().eq("class_id", b.classId).eq("user_id", b.userId).eq("month", b.month);
      return NextResponse.json({ ok: true });
    }
    case "announce": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      const { error } = await admin.from("class_announcements").insert({ class_id: b.classId, body: b.body });
      if (error) return fail("Couldn't post the announcement.", 500);
      return NextResponse.json({ ok: true });
    }
    case "unannounce": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      await admin.from("class_announcements").delete().eq("id", b.id).eq("class_id", b.classId);
      return NextResponse.json({ ok: true });
    }
    case "settings": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      const patch: Record<string, unknown> = {};
      if (b.name !== undefined) patch.name = b.name;
      if (b.fee !== undefined) patch.fee = b.fee;
      if (b.leaderboard !== undefined) patch.leaderboard = b.leaderboard;
      if (Object.keys(patch).length) await admin.from("classes").update(patch).eq("id", b.classId);
      return NextResponse.json({ ok: true });
    }
    case "reportLink":
    case "revokeReport": {
      if (!(await ownsClass(admin, uid, role, b.classId))) return fail("Not your class.", 403);
      await admin.from("class_report_links").update({ revoked: true }).eq("class_id", b.classId).eq("user_id", b.userId);
      if (b.action === "revokeReport") return NextResponse.json({ ok: true });
      const token = randomBytes(18).toString("base64url");
      const { error } = await admin.from("class_report_links").insert({ token, class_id: b.classId, user_id: b.userId });
      if (error) return fail("Couldn't create the link.", 500);
      return NextResponse.json({ ok: true, token });
    }
    case "decide": {
      if (role !== "admin") return fail("Only the admin can do this.", 403);
      const { data: app } = await admin.from("teacher_applications").select("status").eq("user_id", b.userId).maybeSingle();
      if (!app) return fail("Application not found.", 404);
      await admin
        .from("teacher_applications")
        .update({ status: b.approve ? "approved" : "rejected", decided_at: new Date().toISOString() })
        .eq("user_id", b.userId);
      if (b.approve) await setRole(admin, b.userId, "teacher");
      return NextResponse.json({ ok: true });
    }
  }
}
