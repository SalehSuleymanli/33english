"use client";
import type { FunnelEvent } from "./events";

/**
 * Privacy-safe funnel counting: a random id kept on this device, no names, no emails.
 * Each event is sent once per device (per day number), so the numbers are people, not clicks.
 */
const KEY = "structa:aid";
const SENT = "structa:aid-sent";

function anonId(): string {
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return "";
  }
}

export function track(event: FunnelEvent, day?: number) {
  if (typeof window === "undefined") return;
  const id = anonId();
  if (!id) return;
  const tag = `${event}:${day ?? 0}`;
  try {
    const sent: string[] = JSON.parse(localStorage.getItem(SENT) ?? "[]");
    if (sent.includes(tag)) return;
    sent.push(tag);
    localStorage.setItem(SENT, JSON.stringify(sent.slice(-200)));
  } catch {
    /* storage unavailable: still send, the server de-duplicates */
  }
  const body = JSON.stringify({ event, day: day ?? 0, id });
  try {
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else void fetch("/api/track", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true });
  } catch {
    /* never break the app for analytics */
  }
}
