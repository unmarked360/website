"use client";

import { useEffect } from "react";

function applyTheme() {
  try {
    const stored = localStorage.getItem("unmarked-theme");
    const theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.setAttribute("data-theme", theme);
  } catch {
    document.documentElement.setAttribute("data-theme", "light");
  }
}

export function ThemeBoot() {
  useEffect(() => {
    applyTheme();
  }, []);
  return null;
}
