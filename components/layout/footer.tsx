"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/i18n/locale-provider";
import { BackToTop } from "@/components/layout/back-to-top";
import { localizedPath } from "@/lib/i18n/config";

export function Footer() {
  const { locale, dict } = useLocale();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link
          href={localizedPath(locale, "/")}
          className="footer-brand"
          aria-label={dict.nav.homeLabel}
        >
          <Image
            className="footer-logo"
            src="/brand/unmarked-wordmark-white.svg"
            alt=""
            width={461}
            height={80}
            unoptimized
          />
        </Link>
        <nav className="footer-legal" aria-label={dict.footer.legal}>
          <Link href={localizedPath(locale, "/terms")}>{dict.footer.terms}</Link>
          <Link href={localizedPath(locale, "/privacy")}>{dict.footer.privacy}</Link>
        </nav>
        <BackToTop />
      </div>
      <p className="footer-copyright">{dict.footer.copyright}</p>
    </footer>
  );
}
