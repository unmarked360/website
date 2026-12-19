"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLocale } from "@/components/i18n/locale-provider";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SocialLinks } from "@/components/layout/social-links";
import { isHomePath, localizedPath, stripLocalePrefix } from "@/lib/i18n/config";

type NavId = "home" | "about" | "contact" | "credits";

function scrollHome(lenis: ReturnType<typeof useLenis>) {
  if (lenis) {
    lenis.scrollTo(0);
  } else {
    window.scrollTo(0, 0);
  }
}

export function Header() {
  const pathname = usePathname();
  const { locale, dict } = useLocale();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<NavId | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [resizeTick, setResizeTick] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Partial<Record<NavId, HTMLAnchorElement | null>>>({});
  const homePath = localizedPath(locale, "/");
  const creditsPath = localizedPath(locale, "/credits");
  const path = stripLocalePrefix(pathname);

  const navLinks = [
    { id: "home" as const, href: homePath, label: dict.nav.home },
    { id: "about" as const, href: localizedPath(locale, "/#about"), label: dict.nav.about },
    { id: "contact" as const, href: localizedPath(locale, "/#contact"), label: dict.nav.contact },
    { id: "credits" as const, href: creditsPath, label: dict.nav.credits },
  ];

  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 24);

      if (path === "/credits") {
        setActive("credits");
        return;
      }

      if (path !== "/") {
        setActive(null);
        return;
      }

      const about = document.getElementById("about");
      const contact = document.getElementById("contact");
      const marker = window.scrollY + window.innerHeight * 0.38;
      const nearEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;

      if ((contact && marker >= contact.offsetTop) || nearEnd) {
        setActive("contact");
      } else if (about && marker >= about.offsetTop) {
        setActive("about");
      } else {
        setActive("home");
      }
    }

    function onResize() {
      update();
      setResizeTick((value) => value + 1);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, [path]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const item = active ? itemRefs.current[active] : null;
    if (!list || !item) {
      setIndicator({ left: 0, width: 0 });
      return;
    }
    const listBox = list.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    setIndicator({
      left: itemBox.left - listBox.left,
      width: itemBox.width,
    });
  }, [active, pathname, resizeTick, scrolled]);

  function onBrandClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!isHomePath(pathname)) return;
    event.preventDefault();
    scrollHome(lenis);
    history.replaceState(null, "", homePath);
  }

  function onHomeClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!isHomePath(pathname)) return;
    event.preventDefault();
    scrollHome(lenis);
    history.replaceState(null, "", homePath);
  }

  return (
    <header
      className={scrolled ? "site-header is-scrolled" : "site-header"}
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="header-inner">
        <Link
          href={homePath}
          className="masthead"
          aria-label={isHomePath(pathname) ? dict.nav.goTop : dict.nav.homeLabel}
          onClick={onBrandClick}
        >
          <span className="masthead-mark">
            <Image
              src="/brand/unmarked-icon-transparent.svg"
              alt=""
              width={36}
              height={36}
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
            preload
          />
        </Link>

        <nav className="site-nav" aria-label={dict.nav.primary}>
          <div className="site-nav-pill" ref={listRef}>
            <span
              className="site-nav-indicator"
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: indicator.width,
              }}
            />
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className="site-nav-link"
                aria-current={active === link.id ? "location" : undefined}
                ref={(node) => {
                  itemRefs.current[link.id] = node;
                }}
                onClick={link.id === "home" ? onHomeClick : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />
          <SocialLinks variant="nav" />
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
