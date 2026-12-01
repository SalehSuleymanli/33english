"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics/client";

/** Counts one landing-page visit per device. Renders nothing. */
export function TrackVisit() {
  useEffect(() => track("visit"), []);
  return null;
}
