"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLang } from "@/lib/i18n/useLang";
import { trPhrase } from "@/lib/i18n/phrases";
import { button, card } from "@/components/ui/styles";
import { CT } from "./text";
import { act, getJSON } from "./api";

type App = {
  user_id: string;
  full_name: string;
  organisation: string;
  contact: string;
  message: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
  email: string;
};

/** The owner's list of teacher applications, with approve / reject. */
export function AdminApplications() {
  const lang = useLang();
  const t = (k: keyof typeof CT) => (CT[k] as Record<string, string>)[lang];
  const [apps, setApps] = useState<App[] | null>(null);
  const [err, setErr] = useState("");
  const load = useCallback(async () => {
    const r = await getJSON<{ applications: App[] }>("/api/classroom/admin");
    if (r.data) setApps(r.data.applications);
    else setErr(trPhrase(r.error ?? "", lang));
  }, [lang]);
  useEffect(() => {
    let live = true;
    getJSON<{ applications: App[] }>("/api/classroom/admin").then((r) => {
      if (!live) return;
      if (r.data) setApps(r.data.applications);
      else setErr(trPhrase(r.error ?? "", lang));
    });
    return () => {
      live = false;
    };
  }, [lang]);
  const decide = async (userId: string, approve: boolean) => {
    const r = await act({ action: "decide", userId, approve });
    if (!r.ok) setErr(trPhrase(r.error ?? "", lang));
    await load();
  };
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <Link href="/classes" className="text-sm text-muted underline">
        {t("back")}
      </Link>
      <h1 className="text-[2rem] font-extrabold tracking-[-0.03em]">{t("admin")}</h1>
      {err && <p className="text-bad">{err}</p>}
      {apps?.length === 0 && <p className="text-muted">{t("noApps")}</p>}
      {apps?.map((a) => (
        <article key={a.user_id} className={`${card} p-5`}>
          <div className="flex flex-wrap items-baseline gap-2">
            <h2 className="text-lg font-bold">{a.full_name}</h2>
            <span className="text-sm text-muted">{a.email}</span>
            <span
              className={`ml-auto rounded-full px-2 py-0.5 text-xs font-bold ${a.status === "approved" ? "bg-good/15 text-good" : a.status === "rejected" ? "bg-bad/15 text-bad" : "bg-accent/15 text-accent"}`}
            >
              {CT.statusNames[a.status][lang]}
            </span>
          </div>
          {a.organisation && <p className="mt-1 text-sm">{a.organisation}</p>}
          {a.contact && <p className="text-sm text-muted">{a.contact}</p>}
          {a.message && <p className="mt-2 whitespace-pre-wrap text-sm text-ink-2">{a.message}</p>}
          <p className="mt-2 text-xs text-muted">{new Date(a.created_at).toLocaleString(lang === "en" ? "en-GB" : lang)}</p>
          {a.status === "pending" && (
            <div className="mt-4 flex gap-2">
              <button type="button" className={button("primary", "sm")} onClick={() => void decide(a.user_id, true)}>
                {t("approve")}
              </button>
              <button type="button" className={button("secondary", "sm")} onClick={() => void decide(a.user_id, false)}>
                {t("reject")}
              </button>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
