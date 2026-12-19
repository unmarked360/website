"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useLocale } from "@/components/i18n/locale-provider";

export function BackToTop() {
  const lenis = useLenis();
  const { dict } = useLocale();

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label={dict.footer.backToTop}
      onClick={() => {
        if (lenis) {
          lenis.scrollTo(0);
        } else {
          window.scrollTo(0, 0);
        }
        const { pathname, search } = window.location;
        history.replaceState(null, "", `${pathname}${search}`);
      }}
    >
      <Image
        className="back-to-top-icon"
        src="/brand/back-to-top.svg"
        alt=""
        width={44}
        height={44}
        unoptimized
      />
      <span>{dict.footer.backToTop}</span>
    </button>
  );
}
