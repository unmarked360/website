import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { BUSINESS_EMAIL, HANDLE } from "@/lib/site";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for the UNMARKED website and any companion mobile application.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <PageTransition>
      <Reveal>
        <main className="legal-page prose">
          <h1>Terms of Service</h1>
          <p>Last updated: 18 December 2026</p>
          <p>
            These Terms of Service govern your use of the UNMARKED website and any
            UNMARKED mobile application, including an app distributed through the Apple
            App Store or another store. By using the service, you agree to these terms
            and to our <Link href="/privacy">Privacy Policy</Link>.
          </p>

          <h2>1. The service</h2>
          <p>
            UNMARKED is an independent football media platform. The public website
            introduces the brand, its vision and contact details. If we offer an app,
            these terms also cover that app unless a store requires additional terms, in
            which case those store terms apply as well.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            You must be able to form a binding contract to use the service. If you are
            under the age of majority where you live, you may use the service only with
            a parent or guardian’s permission. The service is not directed at children
            under 13.
          </p>

          <h2>3. Licence</h2>
          <p>
            We grant you a personal, non-exclusive, non-transferable, revocable licence
            to access the website and, if installed, the app for your own non-commercial
            use. You may not copy, scrape, reverse engineer, sell or commercially
            exploit the service except as allowed by law.
          </p>

          <h2>4. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the service unlawfully or to harm others</li>
            <li>Interfere with security, availability or other users</li>
            <li>Attempt unauthorised access to systems or data</li>
            <li>Misrepresent an affiliation with UNMARKED</li>
            <li>Use automated means to overload or extract the service</li>
          </ul>

          <h2>5. Intellectual property</h2>
          <p>
            The UNMARKED name, wordmark, Unmarked Display typeface, original writing,
            design, graphics and other content are owned by UNMARKED or its licensors.
            Unmarked Display is the property of UNMARKED. All rights reserved. Stadium
            footage used on the homepage is used under the Pexels licence. Nothing in
            these terms transfers ownership to you.
          </p>

          <h2>6. User messages</h2>
          <p>
            If you send us a message, you confirm you have the right to send it and that
            it is not unlawful. We may use feedback without obligation to you.
          </p>

          <h2>7. Third-party services and links</h2>
          <p>
            The service may link to Instagram, Facebook, TikTok, X/Twitter and other
            sites. We do not control those services. App stores, device makers and
            hosting providers have their own terms.
          </p>

          <h2>8. App Store terms</h2>
          <p>If you download an UNMARKED app from the Apple App Store:</p>
          <ul>
            <li>
              These terms are between you and UNMARKED only, not Apple. Apple is not
              responsible for the app or its content.
            </li>
            <li>
              Your licence is limited to Apple-branded products you own or control, and
              as permitted by the App Store Usage Rules.
            </li>
            <li>
              Apple has no obligation to provide maintenance or support for the app.
            </li>
            <li>
              To the maximum extent permitted by law, Apple has no warranty obligation
              for the app. If the app fails to conform to any applicable warranty, you
              may notify Apple, and Apple may refund the purchase price if any. Apple
              has no other warranty obligation.
            </li>
            <li>
              UNMARKED, not Apple, is responsible for addressing claims about the app,
              including product liability, legal compliance and intellectual-property
              infringement.
            </li>
            <li>
              You represent that you are not located in a country subject to a U.S.
              Government embargo, or designated as a “terrorist supporting” country, and
              that you are not listed on any U.S. Government list of prohibited or
              restricted parties.
            </li>
            <li>
              Apple and its subsidiaries are third-party beneficiaries of these terms
              for an App Store download and may enforce them against you.
            </li>
          </ul>
          <p>
            If you download the app from another store, that store’s terms also apply.
            The store operator is not responsible for UNMARKED content except as its own
            terms require.
          </p>

          <h2>9. Availability</h2>
          <p>
            We may change, suspend or discontinue any part of the service. The site or
            app may be unavailable during maintenance or events beyond our control.
          </p>

          <h2>10. Disclaimer</h2>
          <p>
            The service is provided “as is” and “as available”. Football news, analysis
            and commentary can change. We do not warrant that content is complete,
            current or error-free, or that the service will be uninterrupted. Editorial
            material is not betting, financial or professional advice.
          </p>

          <h2>11. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, UNMARKED is not liable for indirect,
            incidental, special, consequential or punitive damages, or for lost profits,
            data or goodwill, arising from your use of the service. Our total liability
            for any claim relating to the service is limited to the amount you paid us
            for the service in the 12 months before the claim, or 50 US dollars if you
            paid nothing. Some places do not allow certain limitations, so some of these
            limits may not apply to you.
          </p>

          <h2>12. Indemnity</h2>
          <p>
            You agree to indemnify UNMARKED against claims arising from your misuse of
            the service or your breach of these terms, to the extent permitted by law.
          </p>

          <h2>13. Termination</h2>
          <p>
            We may suspend or end access if you breach these terms or if we discontinue
            the service. You may stop using the service at any time and, if you
            installed an app, delete it from your device.
          </p>

          <h2>14. Governing law</h2>
          <p>
            These terms are governed by the laws applicable to UNMARKED’s place of
            establishment, without regard to conflict-of-law rules. Courts with
            jurisdiction there may hear disputes, unless mandatory consumer law in your
            country gives you the right to bring a claim locally.
          </p>

          <h2>15. Changes</h2>
          <p>
            We may update these terms. The “Last updated” date will change when we do.
            Continued use after an update means you accept the revised terms.
          </p>

          <h2>16. Contact</h2>
          <p>
            UNMARKED
            <br />
            Email: <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
            <br />
            Social: {HANDLE}
          </p>
          <p>
            See also our <Link href="/privacy">Privacy Policy</Link> and{" "}
            <Link href="/credits">Credits</Link>.
          </p>
        </main>
      </Reveal>
    </PageTransition>
  );
}
