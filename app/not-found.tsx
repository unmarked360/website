import { Analytics } from "@/components/analytics/analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { MotionRoot } from "@/components/motion/motion-root";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import SiteNotFound from "@/app/(site)/not-found";

export default function NotFound() {
  return (
    <MotionRoot>
      <SmoothScroll>
        <SkipLink />
        <Header />
        <div id="content">
          <SiteNotFound />
        </div>
        <Footer />
        <CookieBanner />
        <Analytics />
      </SmoothScroll>
    </MotionRoot>
  );
}
