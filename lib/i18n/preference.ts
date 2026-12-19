import { LOCALE_PREFERENCE_KEY } from "@/lib/site";
import {
  DEFAULT_LOCALE,
  isLocale,
  localeFromPathname,
  type Locale,
} from "@/lib/i18n/config";

export const LOCALE_PREFERENCE_EVENT = "unmarked-locale-preference";

export type LocaleSuggestion = {
  locale: Locale;
  source: "saved" | "browser";
};

export function matchBrowserLocale(
  languages: readonly string[],
): Locale | null {
  for (const raw of languages) {
    const base = raw.trim().toLowerCase().split("-")[0];
    if (isLocale(base)) return base;
  }
  return null;
}

export function preferredLocale(input: {
  savedLocale: Locale | null;
  browserLanguages: readonly string[];
}): { locale: Locale; source: "saved" | "browser" | "default" } {
  if (input.savedLocale) {
    return { locale: input.savedLocale, source: "saved" };
  }

  const browserLocale = matchBrowserLocale(input.browserLanguages);
  if (browserLocale) {
    return { locale: browserLocale, source: "browser" };
  }

  return { locale: DEFAULT_LOCALE, source: "default" };
}

export function localeSuggestion(input: {
  pathname: string;
  savedLocale: Locale | null;
  browserLanguages: readonly string[];
}): LocaleSuggestion | null {
  const urlLocale = localeFromPathname(input.pathname);

  // A prefixed URL is an explicit locale request. Keep that page as requested.
  if (urlLocale !== DEFAULT_LOCALE) return null;

  const preferred = preferredLocale(input);
  if (preferred.locale === urlLocale || preferred.source === "default") {
    return null;
  }

  return { locale: preferred.locale, source: preferred.source };
}

export function readBrowserLanguages(): string[] {
  if (typeof navigator === "undefined") return [];
  if (navigator.languages?.length) return [...navigator.languages];
  return navigator.language ? [navigator.language] : [];
}

export function readSavedLocale(): Locale | null {
  if (typeof document === "undefined") return null;

  try {
    const stored = window.localStorage.getItem(LOCALE_PREFERENCE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Private mode can block localStorage; fall through to the cookie.
  }

  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${LOCALE_PREFERENCE_KEY}=`));
  const value = match ? decodeURIComponent(match.split("=")[1] ?? "") : null;
  return isLocale(value) ? value : null;
}

export function writeSavedLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_PREFERENCE_KEY, locale);
  } catch {
    // Keep the cookie even if localStorage is unavailable.
  }

  document.cookie = `${LOCALE_PREFERENCE_KEY}=${encodeURIComponent(locale)}; Path=/; Max-Age=31536000; SameSite=Lax`;
  window.dispatchEvent(new Event(LOCALE_PREFERENCE_EVENT));
}

export function subscribeSavedLocale(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LOCALE_PREFERENCE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LOCALE_PREFERENCE_EVENT, onStoreChange);
  };
}
