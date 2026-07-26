/*
 * Shared by the server-rendered inline script in layout.tsx and by the client
 * ThemeToggle, so this file must NOT carry "use client".
 *
 * These constants originally lived in theme-toggle.tsx. Importing a plain
 * value from a "use client" module into a server component hands back a client
 * reference stub rather than the value, so the inline script serialised
 * `localStorage.getItem(undefined)` and never found the stored preference —
 * every load fell back to system and an explicit choice appeared not to stick.
 */

export type Theme = "system" | "light" | "dark";

export const THEME_KEY = "inovex-theme";

/** Same-tab writes don't fire `storage`, so changes are announced explicitly. */
export const THEME_CHANGE_EVENT = "inovex:themechange";

export const THEME_ORDER: Theme[] = ["system", "light", "dark"];

export function isTheme(value: string | null): value is Theme {
  return value === "system" || value === "light" || value === "dark";
}
