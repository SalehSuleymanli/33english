/** Orion earning rules, shared by the server (granting) and the app (explaining). */
export const ORION = {
  active: 1, // a NEW lesson finished today (or a replay on a day with 150+ XP)
  replayXp: 150,
  activePlus: 1, // 200+ XP today
  activePlusXp: 200,
  dailyCap: 2, // the two daily points above, at most 2 a day
  monthlyCap: 40, // and at most 40 a month
  streak7: 3, // every 7-day streak
  stage: 5, // every finished course stage
  maxDiscountAzn: 50, // per product
  maxDiscountShare: 0.5, // and never more than half the price
} as const;
