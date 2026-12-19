import type { Metadata } from "next";
import { LOCALES, localizedPath, type Locale } from "@/lib/i18n/config";

export function localeAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: localizedPath(locale, path),
    languages: Object.fromEntries(
      LOCALES.map((item) => [item, localizedPath(item, path)]),
    ),
  };
}
