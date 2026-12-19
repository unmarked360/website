"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";

export function BackToTop() {
  const lenis = useLenis();

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Back to top"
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
      <span>Back to top</span>
    </button>
  );
}
