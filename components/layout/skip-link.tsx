"use client";

import { useLocale } from "@/components/i18n/locale-provider";

export function SkipLink() {
  const { dict } = useLocale();

  return (
    <a className="skip-link" href="#content">
      {dict.skip}
    </a>
  );
}
