"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  CONSENT_ACCEPTED,
  hasAcceptedCookies,
  subscribeCookieConsent,
  writeCookieConsent,
} from "@/lib/consent";

function getServerAccepted() {
  return true;
}

export function CookieBanner() {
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
        <p id="cookie-title">Cookies</p>
        <p id="cookie-copy">
          We use cookies to remember this choice and, if you accept, to measure visits.
          Read the <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
      </div>
      <button
        type="button"
        className="cookie-accept"
        onClick={() => writeCookieConsent(CONSENT_ACCEPTED)}
      >
        Accept all cookies
      </button>
    </div>
  );
}
