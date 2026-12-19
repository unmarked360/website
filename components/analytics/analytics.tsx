"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { hasAcceptedCookies, subscribeCookieConsent } from "@/lib/consent";

function getServerAccepted() {
  return false;
}

export function Analytics() {
  const token = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;
  const pathname = usePathname();
  const allowed = useSyncExternalStore(
    subscribeCookieConsent,
    hasAcceptedCookies,
    getServerAccepted,
  );

  if (!token || !allowed) return null;
  if (pathname.startsWith("/search") || pathname.startsWith("/studio")) return null;
  return (
    <script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token, spa: true })}
    />
  );
}
