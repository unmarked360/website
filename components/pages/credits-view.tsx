import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { getDictionary } from "@/lib/i18n";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import { localeAlternates } from "@/lib/i18n/metadata";
import { BUSINESS_EMAIL } from "@/lib/site";

export function creditsMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    title: dict.credits.title,
    description: dict.credits.description,
    robots: { index: false, follow: true },
    alternates: localeAlternates(locale, "/credits"),
  };
}

export function CreditsView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <PageTransition>
      <Reveal>
        <main className="legal-page prose">
          <h1>{dict.credits.title}</h1>
          <p>{dict.credits.intro}</p>

          <h2>{dict.credits.footageTitle}</h2>
          <p>
            {dict.credits.footageBefore}{" "}
            <a
              href="https://www.pexels.com/video/soccer-game-in-a-stadium-2657257/"
              rel="noreferrer"
              target="_blank"
            >
              {dict.credits.footageLink}
            </a>
            {dict.credits.footageAfter}
          </p>

          <h2>{dict.credits.photoTitle}</h2>
          <p>{dict.credits.photo}</p>

          <h2>{dict.credits.typeTitle}</h2>
          <p>{dict.credits.type}</p>

          <h2>{dict.credits.toolsTitle}</h2>
          <p>{dict.credits.tools}</p>

          <h2>{dict.credits.contactTitle}</h2>
          <p>
            {dict.credits.inquiries}{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
          </p>
          <p>
            {dict.credits.seeAlso}{" "}
            <Link href={localizedPath(locale, "/privacy")}>{dict.credits.privacy}</Link>{" "}
            {dict.credits.and}{" "}
            <Link href={localizedPath(locale, "/terms")}>{dict.credits.terms}</Link>.
          </p>
        </main>
      </Reveal>
    </PageTransition>
  );
}
