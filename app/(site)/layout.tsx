import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/site-chrome";
import { getRequestDictionary } from "@/lib/i18n/request";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getRequestDictionary();
  return {
    description: dict.hero.philosophy,
    robots: { index: false, follow: false },
  };
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
