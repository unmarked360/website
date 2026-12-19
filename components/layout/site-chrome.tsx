import { Analytics } from "@/components/analytics/analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { LanguageSuggest } from "@/components/i18n/language-suggest";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { MotionRoot } from "@/components/motion/motion-root";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <MotionRoot>
        <SmoothScroll>
          <SkipLink />
          <Header />
          <div id="content">{children}</div>
          <Footer />
          <LanguageSuggest />
          <CookieBanner />
          <Analytics />
        </SmoothScroll>
      </MotionRoot>
    </LocaleProvider>
  );
}
