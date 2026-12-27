import type { ThemeMode } from "@/lib/design-system";

export const THEME_STORAGE_KEY = "sudhanshu-portfolio-theme";

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "dark" || value === "light";
}

/**
 * Reads explicit localStorage preference; falls back to OS prefers-color-scheme
 * when no user preference has been saved.
 */
export function resolvePreferredTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeMode(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors in private browsing contexts
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export function hasExplicitThemePreference(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return isThemeMode(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return false;
  }
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
}

/**
 * Zero-flash inline initialization script for <head>.
 * Checks explicit user choice in localStorage first, then falls back to OS
 * prefers-color-scheme before first paint.
 */
export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var resolved = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', resolved);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;
