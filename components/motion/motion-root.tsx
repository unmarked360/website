"use client";

import { MotionConfig } from "motion/react";
import { EASE_OUT, MOTION } from "@/lib/motion";

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: MOTION.reveal, ease: EASE_OUT }}
    >
      {children}
    </MotionConfig>
  );
}
