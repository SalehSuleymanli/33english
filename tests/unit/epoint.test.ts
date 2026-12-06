import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { createHash } from "node:crypto";
import { encode, sign, verify } from "@/lib/payments/epoint";
import { extendMonthly, quote } from "@/lib/payments/plans";
import { fulfilOrder } from "@/lib/payments/fulfil";

const KEY = "test-private-key";

describe("epoint signatures", () => {
  it("signs as base64(sha1_raw(key + data + key))", () => {
    const data = Buffer.from('{"a":1}').toString("base64");
    const want = createHash("sha1").update(KEY + data + KEY).digest().toString("base64");
    expect(sign(data, KEY)).toBe(want);
  });
  it("accepts a correct callback and rejects tampering", () => {
    const data = Buffer.from(JSON.stringify({ order_id: "x", status: "success", amount: 49 })).toString("base64");
    const sig = sign(data, KEY);
    expect(verify(data, sig, KEY)).toMatchObject({ status: "success", amount: 49 });
    const forged = Buffer.from(JSON.stringify({ order_id: "x", status: "success", amount: 1 })).toString("base64");
    expect(verify(forged, sig, KEY)).toBeNull();
    expect(verify(data, sig.slice(0, -2) + "AA", KEY)).toBeNull();
    expect(verify(data, sig, "")).toBeNull();
  });
  it("encodes payloads as base64 JSON", () => {
    process.env.EPOINT_PRIVATE_KEY = KEY;
    const { data } = encode({ amount: "49.00" });
    expect(JSON.parse(Buffer.from(data, "base64").toString())).toEqual({ amount: "49.00" });
  });
});

describe("plans", () => {
  it("applies Orion up to half the price", () => {
    expect(quote("monthly", 10, true)).toEqual({ price: 49, orion: 10, amount: 39 });
    expect(quote("monthly", 100, true)).toEqual({ price: 49, orion: 24, amount: 25 });
    expect(quote("annual", 100, true)).toEqual({ price: 120, orion: 50, amount: 70 });
    expect(quote("monthly", 40, true)).toEqual({ price: 49, orion: 24, amount: 25 });
    expect(quote("annual", 100, false).amount).toBe(120);
  });
  it("extends from the later of now and the current end", () => {
    const now = Date.parse("2026-12-20T00:00:00Z");
    expect(extendMonthly(null, now)).toBe("2027-01-19T00:00:00.000Z");
    expect(extendMonthly("2026-12-25T00:00:00Z", now)).toBe("2027-01-24T00:00:00.000Z");
    expect(extendMonthly("2026-12-01T00:00:00Z", now)).toBe("2027-01-19T00:00:00.000Z");
  });
});

/** Minimal in-memory stand-in for the Supabase admin client. */
function fakeAdmin(order: Record<string, unknown>) {
  const db: Record<string, Record<string, unknown>[]> = { payment_orders: [order], subscriptions: [], orion_ledger: [] };
  const from = (table: string) => {
    const filters: [string, unknown][] = [];
    let patch: Record<string, unknown> | null = null;
    const match = () => db[table].filter((r) => filters.every(([k, v]) => r[k] === v));
    const q = {
      select: () => q,
      eq: (k: string, v: unknown) => (filters.push([k, v]), q),
      update: (p: Record<string, unknown>) => ((patch = p), q),
      upsert: (row: Record<string, unknown>) => {
        const key = table === "subscriptions" ? "user_id" : "ref";
        const i = db[table].findIndex((r) => r[key] === row[key]);
        if (i >= 0 && table === "subscriptions") db[table][i] = row;
        else if (i < 0) db[table].push(row);
        return Promise.resolve({ error: null });
      },
      maybeSingle: () => Promise.resolve({ data: match()[0] ?? null, error: null }),
      then: (res: (v: unknown) => void) => {
        const rows = match();
        if (patch) rows.forEach((r) => Object.assign(r, patch));
        res({ data: rows.map((r) => ({ id: r.id })), error: null });
      },
    };
    return q;
  };
  return { db, admin: { from } as never };
}

describe("fulfilOrder", () => {
  const base = { id: "o1", user_id: "u1", plan: "monthly", amount: 39, orion_used: 10, status: "pending" };
  it("grants once, records the Orion spend, and ignores repeats", async () => {
    const { db, admin } = fakeAdmin({ ...base });
    expect(await fulfilOrder(admin, "o1", { amount: 39, raw: {} })).toBe("granted");
    expect(db.subscriptions[0]).toMatchObject({ user_id: "u1", plan: "monthly", status: "active" });
    expect(db.orion_ledger[0]).toMatchObject({ kind: "spend", amount: -10 });
    expect(await fulfilOrder(admin, "o1", { amount: 39, raw: {} })).toBe("already");
    expect(db.orion_ledger).toHaveLength(1);
  });
  it("refuses a payment whose amount doesn't match", async () => {
    const { db, admin } = fakeAdmin({ ...base });
    expect(await fulfilOrder(admin, "o1", { amount: 1, raw: {} })).toBe("mismatch");
    expect(db.subscriptions).toHaveLength(0);
  });
  it("lifetime has no end date", async () => {
    const { db, admin } = fakeAdmin({ ...base, plan: "annual", amount: 120, orion_used: 0 });
    expect(await fulfilOrder(admin, "o1", { amount: 120, raw: {} })).toBe("granted");
    expect(db.subscriptions[0]).toMatchObject({ plan: "annual", current_period_end: null });
  });
});
