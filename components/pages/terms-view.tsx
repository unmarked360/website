import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { getDictionary } from "@/lib/i18n";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import { localeAlternates } from "@/lib/i18n/metadata";
import { BUSINESS_EMAIL, HANDLE, TWITTER_HANDLE } from "@/lib/site";

export function termsMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    title: dict.terms.title,
    description: dict.terms.description,
    robots: { index: false, follow: true },
    alternates: localeAlternates(locale, "/terms"),
  };
}

export function TermsView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <PageTransition>
      <Reveal>
        <main className="legal-page prose">
          <h1>{dict.terms.title}</h1>
          <p>{dict.terms.updated}</p>
          <p>
            {dict.terms.introBefore}{" "}
            <Link href={localizedPath(locale, "/privacy")}>{dict.terms.privacy}</Link>.
          </p>

          <h2>{dict.terms.serviceTitle}</h2>
          <p>{dict.terms.service}</p>

          <h2>{dict.terms.eligibilityTitle}</h2>
          <p>{dict.terms.eligibility}</p>

          <h2>{dict.terms.licenceTitle}</h2>
          <p>{dict.terms.licence}</p>

          <h2>{dict.terms.useTitle}</h2>
          <p>{dict.terms.useLead}</p>
          <ul>
            {dict.terms.useItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>{dict.terms.ipTitle}</h2>
          <p>{dict.terms.ip}</p>

          <h2>{dict.terms.messagesTitle}</h2>
          <p>{dict.terms.messages}</p>

          <h2>{dict.terms.thirdTitle}</h2>
          <p>{dict.terms.third}</p>

          <h2>{dict.terms.appleTitle}</h2>
          <p>{dict.terms.appleLead}</p>
          <ul>
            {dict.terms.appleItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{dict.terms.appleClose}</p>

          <h2>{dict.terms.availabilityTitle}</h2>
          <p>{dict.terms.availability}</p>

          <h2>{dict.terms.disclaimerTitle}</h2>
          <p>{dict.terms.disclaimer}</p>

          <h2>{dict.terms.liabilityTitle}</h2>
          <p>{dict.terms.liability}</p>

          <h2>{dict.terms.indemnityTitle}</h2>
          <p>{dict.terms.indemnity}</p>

          <h2>{dict.terms.terminationTitle}</h2>
          <p>{dict.terms.termination}</p>

          <h2>{dict.terms.lawTitle}</h2>
          <p>{dict.terms.law}</p>

          <h2>{dict.terms.changesTitle}</h2>
          <p>{dict.terms.changes}</p>

          <h2>{dict.terms.contactTitle}</h2>
          <p>
            UNMARKED
            <br />
            {dict.terms.emailLabel}{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
            <br />
            {dict.terms.socialLabel} {HANDLE} · X {TWITTER_HANDLE}
          </p>
          <p>
            {dict.terms.seeAlso}{" "}
            <Link href={localizedPath(locale, "/privacy")}>{dict.privacy.title}</Link>{" "}
            {dict.terms.and}{" "}
            <Link href={localizedPath(locale, "/credits")}>{dict.terms.credits}</Link>.
          </p>
        </main>
      </Reveal>
    </PageTransition>
  );
}
