import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import {
  BUSINESS_EMAIL,
  HANDLE,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PRIVACY_EMAIL,
  TIKTOK_URL,
  X_URL,
} from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How UNMARKED collects, uses and protects information on the website and any companion app.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <PageTransition>
      <Reveal>
        <main className="legal-page prose">
          <h1>Privacy Policy</h1>
          <p>Last updated: 18 December 2026</p>
          <p>
            This Privacy Policy explains how UNMARKED (“UNMARKED”, “we”, “us”) collects,
            uses, stores and shares information when you visit{" "}
            <Link href="/">unmarked.football</Link>, use any related UNMARKED mobile
            application, or contact us. It is written so it can be used as the privacy
            policy URL for an App Store or similar store listing.
          </p>
          <p>
            UNMARKED is an independent football media platform. We do not currently
            require an account to read the public website.
          </p>

          <h2>1. Who we are</h2>
          <p>
            The controller of personal information described in this policy is UNMARKED.
            Privacy questions and requests can be sent to{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
          </p>

          <h2>2. Information we collect</h2>
          <p>We collect only the information needed to run the service.</p>
          <ul>
            <li>
              <strong>Information you send us.</strong> If you email us or message us on
              social platforms, we receive your name or handle, email address or
              profile, and the contents of the message.
            </li>
            <li>
              <strong>Technical information.</strong> Like most websites and apps, our
              servers and hosting providers may process IP address, browser or device
              type, operating system, referring page, timestamps and diagnostic logs
              needed to deliver pages, keep the service secure and fix faults.
            </li>
            <li>
              <strong>Cookie and similar data.</strong> We store a cookie-consent choice
              on your device. If you choose “Accept all cookies”, we may load
              privacy-preserving page-view analytics.
            </li>
            <li>
              <strong>App information, if you use a companion app.</strong> A future or
              current UNMARKED app may process device identifiers, crash reports, app
              version, language and, only with your permission, notifications. We will
              not collect precise location, contacts, photos, microphone or camera data
              unless a feature clearly asks for that permission.
            </li>
          </ul>
          <p>
            We do not knowingly collect payment-card numbers on the public website. We
            do not require you to create a public profile.
          </p>

          <h2>3. How we use information</h2>
          <ul>
            <li>To provide, maintain and secure the website and any app</li>
            <li>To remember that you accepted cookies</li>
            <li>To understand, in aggregate, which pages are visited</li>
            <li>To reply to inquiries</li>
            <li>To comply with law and protect our rights</li>
          </ul>
          <p>
            We do not sell personal information. We do not use personal information for
            third-party advertising.
          </p>

          <h2>4. Legal bases</h2>
          <p>
            Where data-protection law requires a legal basis, we rely on: your consent
            for optional analytics cookies; our legitimate interests in running a secure
            media site and answering messages; and legal obligation where we must keep
            or disclose information.
          </p>

          <h2>5. Cookies</h2>
          <p>Cookies are small files stored on your device. We use:</p>
          <ul>
            <li>
              <strong>Necessary cookies and local storage</strong> to remember that you
              accepted cookies, so we do not ask again.
            </li>
            <li>
              <strong>Analytics cookies or beacons</strong>, only after you accept all
              cookies, to count page views. Analytics is not loaded until you accept.
            </li>
          </ul>
          <p>
            You can clear cookies in your browser. If you clear the consent cookie, the
            banner may appear again.
          </p>

          <h2>6. Sharing</h2>
          <p>We may share information with:</p>
          <ul>
            <li>
              Hosting, security and analytics providers that process data on our behalf,
              including Cloudflare
            </li>
            <li>
              App-store platforms, if you download an UNMARKED app, according to their
              own policies
            </li>
            <li>
              Professional advisers or authorities when the law requires it, or to
              protect rights, safety and the service
            </li>
          </ul>
          <p>
            Social links to Instagram, Facebook, TikTok and X/Twitter take you to those
            platforms. Their privacy policies apply once you leave our site.
          </p>

          <h2>7. International transfers</h2>
          <p>
            Our providers may process information in countries other than yours. Where
            required, we use appropriate safeguards for those transfers.
          </p>

          <h2>8. Retention</h2>
          <p>
            We keep inquiry emails for as long as needed to respond and keep a
            reasonable record. Technical logs are kept for a limited period needed for
            security and operations. Cookie consent is stored on your device until it
            expires or you clear it, typically up to 12 months.
          </p>

          <h2>9. Your rights</h2>
          <p>
            Depending on where you live, you may have rights to access, correct, delete,
            restrict or object to processing of your personal information, to withdraw
            consent, and to complain to a supervisory authority. To make a request,
            email <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. We may need
            to verify your identity before we act.
          </p>
          <p>
            If you use an UNMARKED app and later create an account, you may request
            deletion of that account and associated personal data by emailing the same
            address. We will delete or anonymise data unless we must keep it by law.
          </p>

          <h2>10. Children</h2>
          <p>
            The service is intended for a general audience and is not directed at
            children under 13. We do not knowingly collect personal information from
            children under 13. If you believe a child has sent us personal information,
            contact us and we will delete it.
          </p>

          <h2>11. Security</h2>
          <p>
            We use reasonable technical and organisational measures to protect
            information. No website, app or transmission is completely secure.
          </p>

          <h2>12. Third-party services</h2>
          <p>
            Our site may link to Instagram, Facebook, TikTok and X, all at {HANDLE}.
            Those services are operated by other companies.
          </p>
          <ul>
            <li>
              <a href={INSTAGRAM_URL} rel="noreferrer" target="_blank">
                Instagram
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} rel="noreferrer" target="_blank">
                Facebook
              </a>
            </li>
            <li>
              <a href={TIKTOK_URL} rel="noreferrer" target="_blank">
                TikTok
              </a>
            </li>
            <li>
              <a href={X_URL} rel="noreferrer" target="_blank">
                X
              </a>
            </li>
          </ul>

          <h2>13. Changes</h2>
          <p>
            We may update this policy. The “Last updated” date will change when we do.
            Continued use of the service after an update means you have read the revised
            policy.
          </p>

          <h2>14. Contact</h2>
          <p>
            UNMARKED
            <br />
            Email: <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
            <br />
            Social: {HANDLE}
          </p>
          <p>
            See also our <Link href="/terms">Terms of Service</Link> and{" "}
            <Link href="/credits">Credits</Link>.
          </p>
        </main>
      </Reveal>
    </PageTransition>
  );
}
