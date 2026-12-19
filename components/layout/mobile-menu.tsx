"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { SocialLinks } from "@/components/layout/social-links";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
  { href: "/credits", label: "Credits" },
] as const;

export function MobileMenu() {
  const pathname = usePathname();
  return <MobileMenuPanel key={pathname} />;
}

function MobileMenuPanel() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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
    if (pathname !== "/") return;
    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo(0, 0);
    }
    history.replaceState(null, "", "/");
  }

  return (
    <div className={open ? "mobile-menu is-open" : "mobile-menu"}>
      <div className="mobile-bar">
        <Link href="/" className="masthead" aria-label="UNMARKED home">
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
          <SocialLinks variant="nav" className="mobile-socials" />
          <button
            ref={buttonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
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
          aria-label="Site"
        >
          <nav aria-label="Primary">
            <ul>
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={
                      (link.href === "/" && pathname === "/") ||
                      (link.href === "/credits" && pathname === "/credits")
                        ? "is-active"
                        : undefined
                    }
                    onClick={link.href === "/" ? onHomeClick : () => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/#contact" className="menu-cta" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </div>
      ) : null}
    </div>
  );
}
