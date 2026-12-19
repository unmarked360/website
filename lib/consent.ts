import { COOKIE_CONSENT_KEY } from "@/lib/site";

export const CONSENT_ACCEPTED = "accepted";
export const CONSENT_EVENT = "unmarked-cookie-consent";

export function readCookieConsent(): string | null {
  if (typeof document === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (stored) return stored;
  } catch {
    // Private mode can block localStorage; fall through to the cookie.
  }
  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${COOKIE_CONSENT_KEY}=`));
  return match ? decodeURIComponent(match.split("=")[1] ?? "") : null;
}

export function writeCookieConsent(value: string) {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Keep the cookie even if localStorage is unavailable.
  }
  document.cookie = `${COOKIE_CONSENT_KEY}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax`;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function hasAcceptedCookies(): boolean {
  return readCookieConsent() === CONSENT_ACCEPTED;
}

export function subscribeCookieConsent(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
  };
}
