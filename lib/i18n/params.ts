import { notFound } from "next/navigation";
import { isPrefixedLocale, type Locale } from "@/lib/i18n/config";

export async function localeFromParams(
  params: Promise<{ lang: string }>,
): Promise<Exclude<Locale, "en">> {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return lang;
}
