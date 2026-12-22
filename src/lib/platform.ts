"use client";
import { useSyncExternalStore } from "react";

const KEY = "33e:android-app";

/**
 * The Android app (a Trusted Web Activity) opens the site with ?app=android, or with an
 * android-app:// referrer. The flag is kept per session, because the app shares storage with Chrome.
 */
export function markAndroidApp() {
  try {
    const fromApp = new URLSearchParams(location.search).get("app") === "android" || document.referrer.startsWith("android-app://");
    if (fromApp) sessionStorage.setItem(KEY, "1");
  } catch {
    /* storage unavailable */
  }
}

function read() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

/** True inside the Google Play app, where outside payment methods may not be offered. */
export function useInAndroidApp() {
  return useSyncExternalStore(
    () => () => {},
    read,
    () => false,
  );
}
