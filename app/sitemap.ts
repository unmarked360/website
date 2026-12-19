import type { MetadataRoute } from "next";
import { LOCALES, localizedPath } from "@/lib/i18n/config";
import { absoluteUrl } from "@/lib/site";

const PAGES = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.2 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.2 },
  { path: "/credits", changeFrequency: "yearly" as const, priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((locale) =>
    PAGES.map((page) => ({
      url: absoluteUrl(localizedPath(locale, page.path)),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
  );
}
