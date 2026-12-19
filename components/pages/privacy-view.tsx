import type { Metadata } from "next";
import Link from "next/link";
import { SiteLinkText } from "@/components/i18n/site-link-text";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { getDictionary } from "@/lib/i18n";
import { localizedPath, type Locale } from "@/lib/i18n/config";
import { localeAlternates } from "@/lib/i18n/metadata";
import {
  BUSINESS_EMAIL,
  FACEBOOK_URL,
  HANDLE,
  TWITTER_HANDLE,
  INSTAGRAM_URL,
  PRIVACY_EMAIL,
  TIKTOK_URL,
  X_URL,
} from "@/lib/site";

export function privacyMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    title: dict.privacy.title,
    description: dict.privacy.description,
    robots: { index: false, follow: true },
    alternates: localeAlternates(locale, "/privacy"),
  };
}

export function PrivacyView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const home = localizedPath(locale, "/");

  return (
    <PageTransition>
      <Reveal>
        <main className="legal-page prose">
          <h1>{dict.privacy.title}</h1>
          <p>{dict.privacy.updated}</p>
          <p>
            <SiteLinkText text={dict.privacy.intro} href={home} />
          </p>
          <p>{dict.privacy.platform}</p>

          <h2>{dict.privacy.whoTitle}</h2>
          <p>
            {dict.privacy.who}{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
          </p>

          <h2>{dict.privacy.collectTitle}</h2>
          <p>{dict.privacy.collectLead}</p>
          <ul>
            {dict.privacy.collectItems.map((item) => (
              <li key={item.strong}>
                <strong>{item.strong}</strong> {item.text}
              </li>
            ))}
          </ul>
          <p>{dict.privacy.collectClose}</p>

          <h2>{dict.privacy.useTitle}</h2>
          <ul>
            {dict.privacy.useItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{dict.privacy.useClose}</p>

          <h2>{dict.privacy.basesTitle}</h2>
          <p>{dict.privacy.bases}</p>

          <h2>{dict.privacy.cookiesTitle}</h2>
          <p>{dict.privacy.cookiesLead}</p>
          <ul>
            {dict.privacy.cookiesItems.map((item) => (
              <li key={item.strong}>
                <strong>{item.strong}</strong>
                {item.text}
              </li>
            ))}
          </ul>
          <p>{dict.privacy.cookiesClose}</p>

          <h2>{dict.privacy.sharingTitle}</h2>
          <p>{dict.privacy.sharingLead}</p>
          <ul>
            {dict.privacy.sharingItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{dict.privacy.sharingClose}</p>

          <h2>{dict.privacy.transfersTitle}</h2>
          <p>{dict.privacy.transfers}</p>

          <h2>{dict.privacy.retentionTitle}</h2>
          <p>{dict.privacy.retention}</p>

          <h2>{dict.privacy.rightsTitle}</h2>
          <p>
            {dict.privacy.rights}{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. {dict.privacy.rightsClose}
          </p>
          <p>{dict.privacy.rightsApp}</p>

          <h2>{dict.privacy.childrenTitle}</h2>
          <p>{dict.privacy.children}</p>

          <h2>{dict.privacy.securityTitle}</h2>
          <p>{dict.privacy.security}</p>

          <h2>{dict.privacy.thirdTitle}</h2>
          <p>{dict.privacy.third}</p>
          <ul>
            <li>
              <a href={INSTAGRAM_URL} rel="noreferrer" target="_blank">
                Instagram
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} rel="noreferrer" target="_blank">
                Facebook
              </a>
            </li>
            <li>
              <a href={TIKTOK_URL} rel="noreferrer" target="_blank">
                TikTok
              </a>
            </li>
            <li>
              <a href={X_URL} rel="noreferrer" target="_blank">
                X
              </a>
            </li>
          </ul>

          <h2>{dict.privacy.changesTitle}</h2>
          <p>{dict.privacy.changes}</p>

          <h2>{dict.privacy.contactTitle}</h2>
          <p>
            UNMARKED
            <br />
            {dict.privacy.emailLabel}{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
            <br />
            {dict.privacy.socialLabel} {HANDLE} · X {TWITTER_HANDLE}
          </p>
          <p>
            {dict.privacy.seeAlso}{" "}
            <Link href={localizedPath(locale, "/terms")}>{dict.privacy.terms}</Link>{" "}
            {dict.privacy.and}{" "}
            <Link href={localizedPath(locale, "/credits")}>{dict.privacy.credits}</Link>.
          </p>
        </main>
      </Reveal>
    </PageTransition>
  );
}
