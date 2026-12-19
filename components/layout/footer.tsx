import Image from "next/image";
import Link from "next/link";
import { BackToTop } from "@/components/layout/back-to-top";
import { COPYRIGHT } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="footer-brand" aria-label="UNMARKED home">
          <Image
            className="footer-logo"
            src="/brand/unmarked-wordmark-white.svg"
            alt=""
            width={461}
            height={80}
            unoptimized
          />
        </Link>
        <nav className="footer-legal" aria-label="Legal">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </nav>
        <BackToTop />
      </div>
      <p className="footer-copyright">{COPYRIGHT}</p>
    </footer>
  );
}
