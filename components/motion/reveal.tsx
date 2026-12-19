"use client";

import { animate, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { EASE_OUT, MOTION } from "@/lib/motion";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion) return;

    const alreadyVisible = node.getBoundingClientRect().top < window.innerHeight - 40;
    if (alreadyVisible) return;

    node.style.opacity = "0";
    node.style.transform = "translateY(16px)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void animate(
          node,
          { opacity: 1, y: 0 },
          { duration: MOTION.reveal, delay, ease: EASE_OUT },
        );
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      node.style.opacity = "";
      node.style.transform = "";
    };
  }, [delay, reduceMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
