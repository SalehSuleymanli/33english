"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import { isLaunchFree, LAUNCH_END } from "@/lib/launch";
import { useLang } from "@/lib/i18n/useLang";

const noop = () => () => {};
const TEXT = {
  en: (d: string) => `Everything is free until ${d}. All 33 days, all games, no card.`,
  az: (d: string) => `${d}-dək hər şey pulsuzdur. Bütün 33 gün, bütün oyunlar, kartsız.`,
  ru: (d: string) => `До ${d} всё бесплатно. Все 33 дня, все игры, без карты.`,
};

/** True while the free launch period lasts (always false during server rendering). */
export const useLaunchOpen = () =>
  useSyncExternalStore(
    noop,
    () => isLaunchFree(),
    () => false,
  );

/** Shows the launch offer while it lasts; afterwards shows `fallback` (or nothing). Decided on the device, never baked into a page. */
export function LaunchBanner({ className = "", fallback = null }: { className?: string; fallback?: ReactNode }) {
  const open = useLaunchOpen();
  const lang = useLang();
  if (!open) return <>{fallback}</>;
  return (
    <p className={`inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent ${className}`}>
      <span aria-hidden className="size-2 rounded-full bg-accent" />
      {TEXT[lang](LAUNCH_END[lang])}
    </p>
  );
}
