export const SLOGAN = "The game, unmarked.";
export const HANDLE = "@unmarked360";
export const TWITTER_HANDLE = "@unmarkedfc";
export const INSTAGRAM_URL = "https://www.instagram.com/unmarked360";
export const FACEBOOK_URL = "https://www.facebook.com/unmarked360";
export const TIKTOK_URL = "https://www.tiktok.com/@unmarked360";
export const X_URL = "https://x.com/unmarkedfc";
export const BUSINESS_EMAIL = "unmarked360@gmail.com";
export const PRIVACY_EMAIL = "unmarked360@gmail.com";
export const PHILOSOPHY =
  "UNMARKED is an independent football media platform built around a love for the game and the details that often go unnoticed. We cover everything from everyday football news to emerging talent, scouting and statistical analysis. We're just as interested in the player flying under the radar as we are in the biggest names in football. Through storytelling, data and creative visuals, we aim to bring a fresh perspective to familiar conversations and give people a reason to look a little closer at the game they already love.";
export const ABOUT_COPY = PHILOSOPHY;
export const MISSION =
  "To change how people experience football through original design, insightful analysis and creative storytelling, uncovering the details and perspectives that often go unnoticed.";

export const VISION = [
  {
    index: "01",
    title: "The game",
    copy: "UNMARKED is built around a love for football, from everyday news to the biggest names and nights in the sport.",
  },
  {
    index: "02",
    title: "Unmarked",
    copy: "We pay the same attention to the player flying under the radar as we do to the details that often go unnoticed.",
  },
  {
    index: "03",
    title: "Closer",
    copy: "Through storytelling, data and creative visuals, we offer a fresh perspective and a reason to look a little closer.",
  },
] as const;

export const SOCIALS = [
  { label: "Instagram", href: INSTAGRAM_URL, handle: HANDLE },
  { label: "Facebook", href: FACEBOOK_URL, handle: HANDLE },
  { label: "TikTok", href: TIKTOK_URL, handle: HANDLE },
  { label: "Twitter", href: X_URL, handle: TWITTER_HANDLE },
] as const;

export const COOKIE_CONSENT_KEY = "unmarked-cookie-consent";
export const LOCALE_PREFERENCE_KEY = "unmarked-locale";
export const COPYRIGHT =
  "© UNMARKED 2026. All rights reserved. Unmarked Display is the property of UNMARKED.";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.NODE_ENV !== "production") return "http://localhost:3000";
  return "https://unmarked.football";
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function isSampleIndexingDisabled(mode: string): boolean {
  return mode === "sample" || mode === "unpublished" || mode === "setup";
}
