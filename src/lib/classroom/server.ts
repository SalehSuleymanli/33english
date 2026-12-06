import "server-only";
import { randomInt } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getAdminSupabase, getServerSupabase } from "@/lib/supabase/server";

export type Role = "user" | "student" | "teacher" | "admin";

/** The signed-in user and the admin client, or an error response reason. */
export async function caller(): Promise<{ uid: string; email: string; admin: SupabaseClient; role: Role } | { error: string; status: number }> {
  const sb = await getServerSupabase();
  const admin = getAdminSupabase();
  if (!sb || !admin) return { error: "Not available right now.", status: 503 };
  const { data } = await sb.auth.getUser();
  if (!data.user) return { error: "Sign in first.", status: 401 };
  const role = await roleOf(admin, data.user.id);
  return { uid: data.user.id, email: data.user.email ?? "", admin, role };
}

export async function roleOf(admin: SupabaseClient, uid: string): Promise<Role> {
  const { data, error } = await admin.from("profiles").select("role").eq("id", uid).maybeSingle();
  if (error) return "user"; // column missing until the migration runs
  return ((data?.role as Role) ?? "user");
}

export async function setRole(admin: SupabaseClient, uid: string, role: Role) {
  return admin.from("profiles").update({ role }).eq("id", uid);
}

/** After leaving a class: a student with no classes left becomes a plain user again. */
export async function refreshStudentRole(admin: SupabaseClient, uid: string) {
  const role = await roleOf(admin, uid);
  if (role !== "student" && role !== "user") return;
  const { count } = await admin.from("class_members").select("class_id", { count: "exact", head: true }).eq("user_id", uid);
  const next: Role = (count ?? 0) > 0 ? "student" : "user";
  if (next !== role) await setRole(admin, uid, next);
}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I
export function newClassCode(): string {
  return Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
}

export const isTeacher = (r: Role) => r === "teacher" || r === "admin";

/** Display names (and emails for teachers) for a list of users. */
export async function people(admin: SupabaseClient, ids: string[]) {
  const out = new Map<string, { name: string; email: string }>();
  if (!ids.length) return out;
  const { data } = await admin.from("profiles").select("id, display_name").in("id", ids);
  for (const p of data ?? []) out.set(p.id, { name: p.display_name || "", email: "" });
  await Promise.all(
    ids.map(async (id) => {
      const { data: u } = await admin.auth.admin.getUserById(id);
      const cur = out.get(id) ?? { name: "", email: "" };
      out.set(id, { name: cur.name || u.user?.user_metadata?.display_name || "", email: u.user?.email ?? "" });
    }),
  );
  return out;
}

/** True when this teacher owns the class (admins may open any class). */
export async function ownsClass(admin: SupabaseClient, uid: string, role: Role, classId: string) {
  const { data } = await admin.from("classes").select("id, teacher_id, name, code, created_at").eq("id", classId).maybeSingle();
  if (!data) return null;
  if (data.teacher_id !== uid && role !== "admin") return null;
  return data;
}
