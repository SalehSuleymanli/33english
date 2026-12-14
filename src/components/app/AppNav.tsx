"use client";
import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLearner } from "@/lib/learner/store";
import { useT } from "@/lib/i18n/useLang";
import { LangPills } from "./LangSwitch";
import type { UIKey } from "@/lib/i18n/ui";
import {
  IconBook,
  IconCheck,
  IconStar,
  IconChat,
  IconClass,
  IconCourse,
  IconFlag,
  IconGames,
  IconLab,
  IconMic,
  IconPractice,
  IconProgress,
  IconSettings,
  IconToday,
  IconUser,
  IconWords,
} from "./icons";

const ITEMS: {
  href: string;
  label: UIKey;
  Icon: () => React.JSX.Element;
  mobile: boolean;
  group: 1 | 2 | 3;
}[] = [
  {
    href: "/today",
    label: "nav.today",
    Icon: IconToday,
    mobile: true,
    group: 1,
  },
  {
    href: "/intro",
    label: "nav.intro",
    Icon: IconFlag,
    mobile: false,
    group: 1,
  },
  {
    href: "/course",
    label: "nav.course",
    Icon: IconCourse,
    mobile: true,
    group: 1,
  },
  {
    href: "/games",
    label: "nav.games",
    Icon: IconGames,
    mobile: true,
    group: 1,
  },
  {
    href: "/speaking",
    label: "nav.speaking",
    Icon: IconMic,
    mobile: true,
    group: 2,
  },
  {
    href: "/reading",
    label: "nav.reading",
    Icon: IconBook,
    mobile: false,
    group: 2,
  },
  {
    href: "/exams",
    label: "nav.exams",
    Icon: IconCheck,
    mobile: false,
    group: 2,
  },
  {
    href: "/ielts",
    label: "nav.ielts",
    Icon: IconStar,
    mobile: false,
    group: 2,
  },
  {
    href: "/practice",
    label: "nav.practice",
    Icon: IconPractice,
    mobile: true,
    group: 2,
  },
  { href: "/lab", label: "nav.lab", Icon: IconLab, mobile: false, group: 2 },
  {
    href: "/scenarios",
    label: "nav.scenarios",
    Icon: IconChat,
    mobile: false,
    group: 2,
  },
  {
    href: "/words",
    label: "nav.words",
    Icon: IconWords,
    mobile: false,
    group: 2,
  },
  {
    href: "/progress",
    label: "nav.progress",
    Icon: IconProgress,
    mobile: false,
    group: 3,
  },
  {
    href: "/classes",
    label: "nav.classes",
    Icon: IconClass,
    mobile: false,
    group: 3,
  },
  {
    href: "/profile",
    label: "nav.profile",
    Icon: IconUser,
    mobile: false,
    group: 3,
  },
];

const SYNC_LABEL = {
  local: "sync.local",
  syncing: "sync.syncing",
  synced: "sync.synced",
  offline: "sync.offline",
  error: "sync.error",
} as const satisfies Record<string, UIKey>;

/** "Start here" stands out so new learners find the method page first. */
const START_HERE = "bg-good text-white shadow-[0_2px_8px_rgba(22,163,74,0.35)] hover:brightness-110 [&_svg]:text-white dark:text-black dark:[&_svg]:text-black";

export function AppNav() {
  const path = usePathname();
  const { user, sync, hydrated, state } = useLearner();
  const t = useT();
  // stored with achievements so it syncs across devices without a new column
  const highlightIntro = hydrated && !state.achievements["intro-read"];
  const active = (href: string) => path === href || path.startsWith(href + "/");
  return (
    <>
      {/* desktop rail */}
      <aside className="glass fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line/70 px-3 py-6 md:flex">
        <Link href="/" className="px-3" aria-label={t("nav.home")}>
          <Logo />
        </Link>
        <LangPills className="mx-3 mt-4 self-start" />
        <nav aria-label="App" className="mt-4 flex min-h-0 flex-col gap-0.5 overflow-y-auto">
          {ITEMS.map(({ href, label, Icon, group }, i) => (
            <Fragment key={href}>
              {i > 0 && ITEMS[i - 1].group !== group && <hr aria-hidden className="mx-3 my-2 border-line" />}
              <Link
                key={href}
                href={href}
                aria-current={active(href) ? "page" : undefined}
                className={`flex h-11 items-center gap-3 rounded-xl px-3 font-semibold transition-colors ${href === "/intro" && highlightIntro ? START_HERE : active(href) ? "bg-surface text-ink shadow-[0_1px_3px_rgba(0,0,0,0.08)] [&_svg]:text-accent" : "text-ink-2 hover:bg-surface/70 hover:text-ink"}`}
              >
                <Icon />
                {t(label)}
              </Link>
            </Fragment>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1">
          <Link
            href="/settings"
            aria-current={active("/settings") ? "page" : undefined}
            className={`flex h-11 items-center gap-3 rounded-xl px-3 font-semibold ${active("/settings") ? "bg-surface text-ink shadow-[0_1px_3px_rgba(0,0,0,0.08)]" : "text-ink-2 hover:bg-surface/70 hover:text-ink"}`}
          >
            <IconSettings />
            {t("nav.settings")}
          </Link>
          <div className="flex items-center justify-between px-3 pt-2">
            <span className="text-xs text-muted" aria-live="polite">
              {hydrated ? t(user ? SYNC_LABEL[sync] : "sync.local") : ""}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* mobile top bar */}
      <header className="glass sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-line/70 px-4 md:hidden">
        <Link href="/" aria-label={t("nav.home")}>
          <LogoMark />
        </Link>
        <span className="ml-1 hidden text-xs text-muted sm:inline">{hydrated ? t(user ? SYNC_LABEL[sync] : "sync.local") : ""}</span>
        <div className="ml-auto flex items-center gap-1">
          <LangPills />
          <Link href="/profile" aria-label={t("nav.profile")} className="grid size-10 place-items-center rounded-full text-muted hover:text-ink">
            <IconUser />
          </Link>
          <details className="group relative">
            <summary
              aria-label={t("nav.menu")}
              className="grid size-10 cursor-pointer list-none place-items-center rounded-full text-muted hover:text-ink [&::-webkit-details-marker]:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav
              aria-label={t("nav.menu")}
              className="absolute right-0 top-12 z-40 max-h-[75dvh] w-64 overflow-y-auto rounded-2xl border border-line bg-surface p-2 shadow-lift"
            >
              {[
                ...ITEMS,
                {
                  href: "/settings",
                  label: "nav.settings" as UIKey,
                  Icon: IconSettings,
                  mobile: false,
                  group: 3 as const,
                },
              ].map(({ href, label, Icon, group }, i, all) => (
                <Fragment key={href}>
                  {i > 0 && all[i - 1].group !== group && <hr aria-hidden className="mx-3 my-1.5 border-line" />}
                  <Link
                    href={href}
                    aria-current={active(href) ? "page" : undefined}
                    onClick={(e) => (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open")}
                    className={`flex h-11 items-center gap-3 rounded-xl px-3 font-semibold ${href === "/intro" && highlightIntro ? START_HERE : active(href) ? "bg-surface-2 text-ink [&_svg]:text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink"}`}
                  >
                    <Icon />
                    {t(label)}
                  </Link>
                </Fragment>
              ))}
            </nav>
          </details>
        </div>
      </header>

      {/* mobile bottom bar */}
      <nav aria-label="App" className="glass fixed inset-x-0 bottom-0 z-30 border-t border-line/70 pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid grid-cols-5">
          {ITEMS.filter((i) => i.mobile).map(({ href, label, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={active(href) ? "page" : undefined}
                className={`flex h-16 flex-col items-center justify-center gap-1 text-[0.72rem] font-semibold ${active(href) ? "text-accent" : "text-muted"}`}
              >
                <Icon />
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
