import { de } from "@/lib/i18n/de";
import { en, type Dictionary } from "@/lib/i18n/en";
import { es } from "@/lib/i18n/es";
import { fr } from "@/lib/i18n/fr";
import { it } from "@/lib/i18n/it";
import { pt } from "@/lib/i18n/pt";
import { ru } from "@/lib/i18n/ru";
import { tr } from "@/lib/i18n/tr";
import type { Locale } from "@/lib/i18n/config";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  fr,
  pt,
  it,
  es,
  de,
  tr,
  ru,
};

export type { Dictionary };
export {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_HEADER,
  LOCALE_NAMES,
  PREFIXED_LOCALES,
  isHomePath,
  isLocale,
  isPrefixedLocale,
  localeFromPathname,
  localizedPath,
  stripLocalePrefix,
} from "@/lib/i18n/config";
export type { Locale } from "@/lib/i18n/config";

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
