import { NextResponse } from "next/server";
import { z } from "zod";
import { caller, isTeacher, newClassCode, people, refreshStudentRole, setRole, ownsClass } from "@/lib/classroom/server";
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
    isTeacher(role) ? admin.from("classes").select("id, name, code, created_at").eq("teacher_id", uid).eq("archived", false).order("created_at") : Promise.resolve({ data: [] as { id: string; name: string; code: string; created_at: string }[] }),
  ]);
  const classIds = (memberships ?? []).map((m) => m.class_id);
  const [{ data: joined }, { data: tasks }, { data: lessons }, counts] = await Promise.all([
    classIds.length ? admin.from("classes").select("id, name, teacher_id").in("id", classIds) : Promise.resolve({ data: [] as { id: string; name: string; teacher_id: string }[] }),
    classIds.length ? admin.from("class_assignments").select("id, class_id, title, day, due_on, note, created_at").in("class_id", classIds).order("created_at", { ascending: false }) : Promise.resolve({ data: [] as { id: string; class_id: string; title: string; day: number | null; due_on: string | null; note: string; created_at: string }[] }),
    admin.from("lesson_progress").select("day").eq("user_id", uid).eq("status", "completed"),
    Promise.all((own ?? []).map(async (k) => [k.id, (await admin.from("class_members").select("user_id", { count: "exact", head: true }).eq("class_id", k.id)).count ?? 0] as const)),
  ]);
  const done = new Set((lessons ?? []).map((l) => l.day));
  const teachers = await people(admin, [...new Set((joined ?? []).map((j) => j.teacher_id))]);
  const memberCount = new Map(counts);
  return NextResponse.json({
    role,
    application: app ?? null,
    studentClasses: (joined ?? []).map((k) => ({
      id: k.id,
      name: k.name,
      teacher: teachers.get(k.teacher_id)?.name || "",
      assignments: (tasks ?? []).filter((t) => t.class_id === k.id).map((t) => ({ ...t, done: t.day != null && done.has(t.day) })),
    })),
    teacherClasses: (own ?? []).map((k) => ({ ...k, members: memberCount.get(k.id) ?? 0 })),
  });
}

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("join"), code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{6}$/) }),
  z.object({ action: z.literal("leave"), classId: z.string().uuid() }),
  z.object({ action: z.literal("apply"), fullName: z.string().trim().min(2).max(120), organisation: z.string().trim().max(160).default(""), contact: z.string().trim().max(120).default(""), message: z.string().trim().max(1000).default("") }),
  z.object({ action: z.literal("create"), name: z.string().trim().min(1).max(80) }),
  z.object({ action: z.literal("assign"), classId: z.string().uuid(), title: z.string().trim().min(1).max(120), day: z.number().int().min(1).max(33).nullable(), dueOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(), note: z.string().trim().max(600).default("") }),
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
      const { error } = await admin.from("teacher_applications").upsert({ user_id: uid, full_name: b.fullName, organisation: b.organisation, contact: b.contact, message: b.message, status: "pending", created_at: new Date().toISOString(), decided_at: null }, { onConflict: "user_id" });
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
      const { error } = await admin.from("class_assignments").insert({ class_id: b.classId, title: b.title, day: b.day, due_on: b.dueOn, note: b.note });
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
    case "decide": {
      if (role !== "admin") return fail("Only the admin can do this.", 403);
      const { data: app } = await admin.from("teacher_applications").select("status").eq("user_id", b.userId).maybeSingle();
      if (!app) return fail("Application not found.", 404);
      await admin.from("teacher_applications").update({ status: b.approve ? "approved" : "rejected", decided_at: new Date().toISOString() }).eq("user_id", b.userId);
      if (b.approve) await setRole(admin, b.userId, "teacher");
      return NextResponse.json({ ok: true });
    }
  }
}
