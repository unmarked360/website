"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useSyncExternalStore } from "react";
import { getDictionary } from "@/lib/i18n";
import {
  localeFromPathname,
  localizedPath,
  stripLocalePrefix,
} from "@/lib/i18n/config";
import {
  localeSuggestion,
  readBrowserLanguages,
  readSavedLocale,
  subscribeSavedLocale,
  writeSavedLocale,
} from "@/lib/i18n/preference";

function getServerSavedLocale() {
  return null;
}

function getServerBrowserLanguages() {
  return null;
}

function subscribeBrowserLanguages() {
  return () => {};
}

function getBrowserLanguagesSnapshot() {
  return readBrowserLanguages().join(",");
}

export function LanguageSuggest() {
  const pathname = usePathname();
  const titleId = useId();
  const copyId = useId();
  const savedLocale = useSyncExternalStore(
    subscribeSavedLocale,
    readSavedLocale,
    getServerSavedLocale,
  );
  const browserKey = useSyncExternalStore(
    subscribeBrowserLanguages,
    getBrowserLanguagesSnapshot,
    getServerBrowserLanguages,
  );

  const suggestion =
    browserKey === null
      ? null
      : localeSuggestion({
          pathname,
          savedLocale,
          browserLanguages: browserKey ? browserKey.split(",") : [],
        });

  useEffect(() => {
    if (!suggestion) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        writeSavedLocale(localeFromPathname(pathname));
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pathname, suggestion?.locale]);

  if (!suggestion) return null;

  const dict = getDictionary(suggestion.locale);
  const currentLocale = localeFromPathname(pathname);
  const targetPath = localizedPath(
    suggestion.locale,
    stripLocalePrefix(pathname),
  );

  return (
    <div
      className="language-suggest"
      role="dialog"
      aria-labelledby={titleId}
      aria-describedby={copyId}
      lang={suggestion.locale}
    >
      <div className="language-suggest-copy">
        <p id={titleId}>{dict.languageSuggest.title}</p>
        <p id={copyId}>
          {suggestion.source === "saved"
            ? dict.languageSuggest.saved
            : dict.languageSuggest.browser}
        </p>
      </div>
      <div className="language-suggest-actions">
        <Link
          href={targetPath}
          hrefLang={suggestion.locale}
          className="language-suggest-switch"
          onClick={() => writeSavedLocale(suggestion.locale)}
        >
          {dict.languageSuggest.switch}
        </Link>
        <button
          type="button"
          className="language-suggest-stay"
          onClick={() => writeSavedLocale(currentLocale)}
        >
          {dict.languageSuggest.stay}
        </button>
      </div>
    </div>
  );
}
