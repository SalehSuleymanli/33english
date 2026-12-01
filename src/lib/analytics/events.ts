/** Funnel events. Each is counted once per device (and per day number where given). */
export const FUNNEL_EVENTS = ["visit", "signup", "day_start", "day_complete", "waitlist"] as const;
export type FunnelEvent = (typeof FUNNEL_EVENTS)[number];
