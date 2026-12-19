"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/locale-provider";
import {
  LOCALES,
  LOCALE_NAMES,
  localizedPath,
  stripLocalePrefix,
} from "@/lib/i18n/config";
import { writeSavedLocale } from "@/lib/i18n/preference";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const { locale, dict } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const currentPath = stripLocalePrefix(pathname);

  useEffect(() => {
    if (!open) return;

    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={compact ? "language-switcher is-compact" : "language-switcher"}
    >
      <button
        ref={buttonRef}
        type="button"
        className="language-switcher-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="listbox"
        aria-label={dict.language}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          className="language-switcher-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8.25" />
          <path d="M3.75 12h16.5" />
          <path d="M12 3.75c2.4 2.3 3.6 5.05 3.6 8.25s-1.2 5.95-3.6 8.25c-2.4-2.3-3.6-5.05-3.6-8.25s1.2-5.95 3.6-8.25Z" />
        </svg>
        <span>{locale.toUpperCase()}</span>
      </button>
      {open ? (
        <ul id={menuId} className="language-switcher-menu" role="listbox" aria-label={dict.language}>
          {LOCALES.map((item) => (
            <li key={item} role="option" aria-selected={item === locale}>
              <Link
                href={localizedPath(item, currentPath)}
                hrefLang={item}
                lang={item}
                aria-current={item === locale ? "true" : undefined}
                onClick={() => {
                  writeSavedLocale(item);
                  setOpen(false);
                }}
              >
                <span>{item.toUpperCase()}</span>
                <span>{LOCALE_NAMES[item]}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
