export const LOCALES = ["en", "fr", "pt", "it", "es", "de", "tr", "ru"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const PREFIXED_LOCALES = LOCALES.filter(
  (locale): locale is Exclude<Locale, "en"> => locale !== DEFAULT_LOCALE,
);

export const LOCALE_HEADER = "x-unmarked-locale";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  pt: "Português",
  it: "Italiano",
  es: "Español",
  de: "Deutsch",
  tr: "Türkçe",
  ru: "Русский",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function isPrefixedLocale(
  value: string | null | undefined,
): value is Exclude<Locale, "en"> {
  return PREFIXED_LOCALES.includes(value as Exclude<Locale, "en">);
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return isPrefixedLocale(segment) ? segment : DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  const locale = localeFromPathname(pathname);
  if (locale === DEFAULT_LOCALE) return pathname || "/";
  const stripped = pathname.slice(locale.length + 1);
  return stripped.startsWith("/") ? stripped : "/";
}

export function localizedPath(locale: Locale, path: string): string {
  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const raw = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const normalized = !raw || raw === "/" ? "/" : raw.startsWith("/") ? raw : `/${raw}`;

  if (locale === DEFAULT_LOCALE) {
    return `${normalized}${hash}`;
  }

  return `${normalized === "/" ? `/${locale}` : `/${locale}${normalized}`}${hash}`;
}

export function isHomePath(pathname: string): boolean {
  const path = stripLocalePrefix(pathname);
  return path === "/";
}
