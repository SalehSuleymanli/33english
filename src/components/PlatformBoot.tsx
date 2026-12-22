"use client";
import { useEffect } from "react";
import { markAndroidApp } from "@/lib/platform";

/** Remembers whether we run inside the Android app and registers the offline service worker. */
export function PlatformBoot() {
  useEffect(() => {
    markAndroidApp();
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}
