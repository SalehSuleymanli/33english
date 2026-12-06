"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLearner } from "@/lib/learner/store";
import { useLang } from "@/lib/i18n/useLang";
import { RoleBadge } from "./ClassesView";
import { CT } from "./text";

type Role = "user" | "student" | "teacher" | "admin";

/** "Status: Student" line for the profile page (signed-in users only). */
export function ProfileStatus() {
  const { user } = useLearner();
  const lang = useLang();
  const [role, setRole] = useState<Role | null>(null);
  useEffect(() => {
    if (!user) return;
    let live = true;
    fetch("/api/classroom", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => live && j?.role && setRole(j.role))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [user]);
  if (!user || !role) return null;
  return (
    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-muted">
      {CT.status[lang]}: <RoleBadge role={role} />
      <Link href="/classes" className="text-accent underline">
        {CT.title[lang]}
      </Link>
    </p>
  );
}
