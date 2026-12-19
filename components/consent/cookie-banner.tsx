"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useLocale } from "@/components/i18n/locale-provider";
import {
  CONSENT_ACCEPTED,
  hasAcceptedCookies,
  subscribeCookieConsent,
  writeCookieConsent,
} from "@/lib/consent";
import { localizedPath } from "@/lib/i18n/config";

function getServerAccepted() {
  return true;
}

export function CookieBanner() {
  const { locale, dict } = useLocale();
  const accepted = useSyncExternalStore(
    subscribeCookieConsent,
    hasAcceptedCookies,
    getServerAccepted,
  );

  if (accepted) return null;

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-copy"
    >
      <div className="cookie-copy">
        <p id="cookie-title">{dict.cookies.title}</p>
        <p id="cookie-copy">
          {dict.cookies.copy}{" "}
          <Link href={localizedPath(locale, "/privacy")}>{dict.cookies.privacy}</Link>{" "}
          {dict.cookies.and}{" "}
          <Link href={localizedPath(locale, "/terms")}>{dict.cookies.terms}</Link>.
        </p>
      </div>
      <button
        type="button"
        className="cookie-accept"
        onClick={() => writeCookieConsent(CONSENT_ACCEPTED)}
      >
        {dict.cookies.accept}
      </button>
    </div>
  );
}
