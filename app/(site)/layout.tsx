import type { Metadata } from "next";
import { Analytics } from "@/components/analytics/analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { MotionRoot } from "@/components/motion/motion-root";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { PHILOSOPHY } from "@/lib/site";

export const metadata: Metadata = {
  description: PHILOSOPHY,
  robots: { index: false, follow: false },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot>
      <SmoothScroll>
        <SkipLink />
        <Header />
        <div id="content">{children}</div>
        <Footer />
        <CookieBanner />
        <Analytics />
      </SmoothScroll>
    </MotionRoot>
  );
}
