import "server-only";

/** Accounts that pay a test price for every plan, so the real payment flow can be tried cheaply. Server-only. */
const TEST_PRICE_EMAILS = new Set(["xeyyamdll@gmail.com", "pleasesongname1@gmail.com"]);
export const TEST_PRICE = 1;

export const isTestPriceAccount = (email?: string | null) => !!email && TEST_PRICE_EMAILS.has(email.trim().toLowerCase());
