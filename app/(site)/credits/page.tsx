import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { BUSINESS_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Credits",
  description:
    "Sources for the UNMARKED brand site: footage, photography, type and tools.",
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  return (
    <PageTransition>
      <Reveal>
        <main className="legal-page prose">
          <h1>Credits</h1>
          <p>This page records the third-party work used on the UNMARKED brand site.</p>

          <h2>Stadium footage</h2>
          <p>
            The homepage hero uses stadium footage from Pexels,{" "}
            <a
              href="https://www.pexels.com/video/soccer-game-in-a-stadium-2657257/"
              rel="noreferrer"
              target="_blank"
            >
              Soccer game in a stadium
            </a>
            , under the Pexels licence.
          </p>

          <h2>About photograph</h2>
          <p>
            The photograph in the About section is used for the brand site. The
            photographer is not recorded in the project files.
          </p>

          <h2>Type</h2>
          <p>
            Headlines are set in Unmarked Display. Unmarked Display is the property of
            UNMARKED. All rights reserved. Body text is set in Geist and Geist Mono from
            Vercel, licensed under the SIL Open Font License.
          </p>

          <h2>Site tools</h2>
          <p>
            Smooth scrolling is provided by Lenis. Page motion uses Motion. The site is
            built with Next.js.
          </p>

          <h2>Contact</h2>
          <p>
            Business inquiries:{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
          </p>
          <p>
            See also the <Link href="/privacy">Privacy Policy</Link> and{" "}
            <Link href="/terms">Terms of Service</Link>.
          </p>
        </main>
      </Reveal>
    </PageTransition>
  );
}
