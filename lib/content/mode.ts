import type { ContentMode } from "./types";

export function hasSanityConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() &&
    process.env.NEXT_PUBLIC_SANITY_DATASET?.trim(),
  );
}

export function getContentMode(): ContentMode {
  const explicit = process.env.UNMARKED_CONTENT_MODE?.trim().toLowerCase();
  if (explicit === "sample") return "sample";
  if (explicit === "sanity") {
    return hasSanityConfig()
      ? "sanity"
      : process.env.NODE_ENV === "production"
        ? "unpublished"
        : "setup";
  }
  if (hasSanityConfig()) return "sanity";
  if (process.env.NODE_ENV !== "production") return "sample";
  return "unpublished";
}

export function isSampleMode(): boolean {
  return getContentMode() === "sample";
}
