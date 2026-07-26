"use client";

import { useEffect, useSyncExternalStore } from "react";
import { MoonIcon, SunIcon, SystemIcon } from "./icons";
import {
  THEME_CHANGE_EVENT,
  THEME_KEY,
  THEME_ORDER,
  isTheme,
  type Theme,
} from "../lib/theme";

/*
 * Three states, not two. A binary switch has no way back to "follow the OS"
 * once it has been touched, so a visitor who taps it in daylight is pinned to
 * light forever, including at night. System is the default and the first stop
 * in the cycle.
 *
 * The class is applied by the blocking script in layout.tsx, not here — by the
 * time React hydrates, first paint has already happened. This component reads
 * the stored preference and writes changes back.
 *
 * Read through `useSyncExternalStore` rather than an effect: localStorage is
 * an external store, it is unavailable during SSR, and this gives a defined
 * server snapshot instead of setting state after mount.
 */

const LABEL: Record<Theme, string> = {
  system: "System theme",
  light: "Light theme",
  dark: "Dark theme",
};

const ICON = { system: SystemIcon, light: SunIcon, dark: MoonIcon };

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

function getSnapshot(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return isTheme(stored) ? stored : "system";
  } catch {
    /* Private mode / storage disabled — fall back to following the OS. */
    return "system";
  }
}

/* The server cannot know the preference, so it renders the neutral default
 * and React swaps in the real one after hydration. */
const getServerSnapshot = (): Theme => "system";

/** Mirrors the inline script so both agree on what a theme resolves to. */
function apply(theme: Theme) {
  const dark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.dataset.theme = theme;
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  /* In system mode the OS can change under us — at sunset, or when the user
   * flips their own setting — so follow it live rather than only at load. */
  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme]);

  function cycle() {
    const next = THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % THEME_ORDER.length];
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* Preference won't persist, but the page should still change. */
    }
    apply(next);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  const Icon = ICON[theme];

  return (
    <button
      aria-label={`${LABEL[theme]}. Activate to change.`}
      className={`flex size-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-sm border border-card-border bg-paper-white text-ink-black transition-colors hover:bg-surface-container ${className}`}
      onClick={cycle}
      title={LABEL[theme]}
      type="button"
    >
      <Icon className="size-5" />
      <span className="sr-only">{LABEL[theme]}</span>
    </button>
  );
}
