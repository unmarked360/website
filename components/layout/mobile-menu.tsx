"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLocale } from "@/components/i18n/locale-provider";
import { SocialLinks } from "@/components/layout/social-links";
import { isHomePath, localizedPath, stripLocalePrefix } from "@/lib/i18n/config";

export function MobileMenu() {
  const pathname = usePathname();
  return <MobileMenuPanel key={pathname} />;
}

function MobileMenuPanel() {
  const pathname = usePathname();
  const { locale, dict } = useLocale();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const homePath = localizedPath(locale, "/");
  const creditsPath = localizedPath(locale, "/credits");
  const path = stripLocalePrefix(pathname);

  const links = [
    { href: homePath, label: dict.nav.home },
    { href: localizedPath(locale, "/#about"), label: dict.nav.about },
    { href: localizedPath(locale, "/#contact"), label: dict.nav.contact },
    { href: creditsPath, label: dict.nav.credits },
  ];

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>("a, button");
    focusable?.[0]?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key === "Tab" && focusable && focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function onHomeClick(event: MouseEvent<HTMLAnchorElement>) {
    setOpen(false);
    if (!isHomePath(pathname)) return;
    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo(0, 0);
    }
    history.replaceState(null, "", homePath);
  }

  return (
    <div className={open ? "mobile-menu is-open" : "mobile-menu"}>
      <div className="mobile-bar">
        <Link href={homePath} className="masthead" aria-label={dict.nav.homeLabel}>
          <span className="masthead-mark">
            <Image
              src="/brand/unmarked-icon-transparent.svg"
              alt=""
              width={32}
              height={32}
              unoptimized
            />
          </span>
          <Image
            className="masthead-logo"
            src="/brand/unmarked-wordmark-white.svg"
            alt=""
            width={461}
            height={80}
            unoptimized
          />
        </Link>
        <div className="mobile-bar-end">
          <LanguageSwitcher compact />
          <SocialLinks variant="nav" className="mobile-socials" />
          <button
            ref={buttonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      {open ? (
        <div
          ref={panelRef}
          id={panelId}
          className="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.site}
        >
          <nav aria-label={dict.nav.primary}>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={
                      (link.href === homePath && path === "/") ||
                      (link.href === creditsPath && path === "/credits")
                        ? "is-active"
                        : undefined
                    }
                    onClick={link.href === homePath ? onHomeClick : () => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href={localizedPath(locale, "/#contact")}
            className="menu-cta"
            onClick={() => setOpen(false)}
          >
            {dict.nav.contact}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
