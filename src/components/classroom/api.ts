"use client";
/** Small fetch helpers for the classroom API. Errors come back as readable messages. */
export async function getJSON<T>(url: string): Promise<{ data?: T; error?: string; status: number }> {
  try {
    const r = await fetch(url, { cache: "no-store" });
    const j = await r.json().catch(() => ({}));
    return r.ok ? { data: j as T, status: r.status } : { error: j.error ?? "Something went wrong. Try again.", status: r.status };
  } catch {
    return { error: "Something went wrong. Try again.", status: 0 };
  }
}
export async function act(body: Record<string, unknown>): Promise<{ ok: boolean; error?: string; data?: Record<string, unknown> }> {
  try {
    const r = await fetch("/api/classroom", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    return r.ok ? { ok: true, data: j } : { ok: false, error: j.error ?? "Something went wrong. Try again." };
  } catch {
    return { ok: false, error: "Something went wrong. Try again." };
  }
}
