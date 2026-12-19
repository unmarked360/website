"use client";

import { ReactLenis } from "lenis/react";

const LENIS_OPTIONS = {
  lerp: 0.05,
  duration: 2.5,
  smoothWheel: true,
  wheelMultiplier: 0.7,
  autoRaf: true,
  anchors: true,
} as const;

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      {children}
    </ReactLenis>
  );
}
