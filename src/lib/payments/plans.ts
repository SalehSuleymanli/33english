import { PRICES, maxOrionDiscount } from "@/lib/pricing";

export type PlanId = "monthly" | "annual";
export const MONTHLY_DAYS = 30;

/** What the learner pays: list price minus Orion points (1 Orion = 1 AZN, at most half the price). */
export function quote(plan: PlanId, orionBalance: number, useOrion: boolean) {
  const price = plan === "annual" ? PRICES.annual : PRICES.monthly;
  const orion = useOrion ? maxOrionDiscount(price, orionBalance) : 0;
  return { price, orion, amount: Math.round((price - orion) * 100) / 100 };
}

/** New access end after paying for a month: 30 days from now, or from the current end if it is still in the future. */
export function extendMonthly(currentEnd: string | null | undefined, now = Date.now()): string {
  const from = currentEnd && Date.parse(currentEnd) > now ? Date.parse(currentEnd) : now;
  return new Date(from + MONTHLY_DAYS * 86_400_000).toISOString();
}
