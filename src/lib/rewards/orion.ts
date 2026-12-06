import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Orion loyalty points — no cash value. 1 Orion = 1 AZN off, at most half of any price.
 * Earned only on the server, from facts the server already verified:
 *  - +1 for finishing a new lesson today (a replay counts only on a day with 150+ XP)
 *  - +1 for earning 200+ XP today
 *    (these two share a hard cap of 2 per day and 40 per month)
 *  - +3 for every 7-day streak (7, 14, 21, …)
 *  - +5 for each completed course stage
 */
import { ORION } from "./orion-rules";
export { ORION };

export type OrionFacts = { today: Record<string, number>; todayXp: number; streak: number; stages: string[] };
export type OrionGrant = { kind: string; ref: string; amount: number; capped: boolean };

/** What the learner has earned according to today's facts (before de-duplication). */
export function orionDue(f: OrionFacts, date: string): OrionGrant[] {
  const out: OrionGrant[] = [];
  const newLesson = (f.today.lesson_complete ?? 0) > 0;
  const solidReplay = (f.today.lesson_replay ?? 0) > 0 && f.todayXp >= ORION.replayXp;
  if (newLesson || solidReplay) out.push({ kind: "active", ref: date, amount: ORION.active, capped: true });
  if (f.todayXp >= ORION.activePlusXp) out.push({ kind: "active_plus", ref: date, amount: ORION.activePlus, capped: true });
  if (f.streak > 0 && f.streak % 7 === 0) out.push({ kind: "streak", ref: `${f.streak}@${date}`, amount: ORION.streak7, capped: false });
  for (const s of f.stages) out.push({ kind: "stage", ref: s, amount: ORION.stage, capped: false });
  return out;
}

export type OrionState = { balance: number; today: number; granted: number };

const missing = (msg: string) => /does not exist|schema cache|Could not find/i.test(msg);

/** Grants anything due and returns the balance. Never throws: Orion must not break XP rewards. */
export async function syncOrion(admin: SupabaseClient, uid: string, date: string, f: OrionFacts): Promise<OrionState | null> {
  try {
    const { data, error } = await admin.from("orion_ledger").select("kind, ref, amount, local_date").eq("user_id", uid);
    if (error) {
      if (!missing(error.message)) console.error("[orion]", error.message);
      return null;
    }
    const rows = data ?? [];
    const have = new Set(rows.map((r) => `${r.kind}|${r.ref}`));
    let granted = 0;
    const month = date.slice(0, 7);
    let monthCapped = rows.filter((r) => String(r.local_date).startsWith(month) && (r.kind === "active" || r.kind === "active_plus")).reduce((n, r) => n + Number(r.amount), 0);
    for (const g of orionDue(f, date)) {
      if (have.has(`${g.kind}|${g.ref}`)) continue;
      if (g.capped && monthCapped >= ORION.monthlyCap) continue;
      const { data: amt, error: e } = await admin.rpc("grant_orion", {
        p_user: uid,
        p_kind: g.kind,
        p_ref: g.ref,
        p_amount: g.amount,
        p_local_date: date,
        p_daily_cap: g.capped ? ORION.dailyCap : null,
      });
      if (e) {
        console.error("[orion] grant", e.message);
        continue;
      }
      if (Number(amt) > 0) {
        granted += Number(amt);
        if (g.capped) monthCapped += Number(amt);
        rows.push({ kind: g.kind, ref: g.ref, amount: Number(amt), local_date: date });
      }
    }
    const balance = rows.reduce((n, r) => n + Number(r.amount), 0);
    const today = rows.filter((r) => r.local_date === date && (r.kind === "active" || r.kind === "active_plus")).reduce((n, r) => n + Number(r.amount), 0);
    return { balance: Math.max(0, balance), today, granted };
  } catch (e) {
    console.error("[orion]", e);
    return null;
  }
}
