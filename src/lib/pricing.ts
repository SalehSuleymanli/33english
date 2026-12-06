/**
 * Displayed prices (AZN). "annual" is the internal key for the one-time lifetime plan —
 * the Paddle price behind it must be a one-time price, not a subscription.
 */
export const PRICES = {
  currency: "AZN",
  monthly: 49,
  annual: 120, // lifetime access, one payment
};

/** Orion loyalty points: 1 Orion = 1 AZN off, at most half of the price. */
export const ORION_MAX_SHARE = 0.5;
export const ORION_MAX_AZN = 50;
/** Orion discount on one product: the smallest of your balance, half the price, and 50 AZN. */
export const maxOrionDiscount = (price: number, balance: number) => Math.max(0, Math.min(Math.floor(balance), Math.floor(price * ORION_MAX_SHARE), ORION_MAX_AZN));

export const PREMIUM_FEATURES = [
  "All 33 days of the course",
  "Days 8–33: relative clauses, the perfect, the passive, conditionals, reported speech, IELTS and more",
  "All real-life scenarios",
  "Detailed progress by structure and skill",
  "Future courses and learning paths as they are released",
];

export const FREE_FEATURES = [
  "Days 1–7: there is, to be, actions, modals, have, I want you to, comparisons",
  "The Sentence Lab — all six structures",
  "Placement check",
  "Spaced review and mistake practice",
  "Your word collection and bookmarks",
  "Progress tracking",
];

export const fmt = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2)} ${PRICES.currency}`;
