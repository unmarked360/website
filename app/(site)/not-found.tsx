import Image from "next/image";
import Link from "next/link";
import { PageTransition } from "@/components/motion/page-transition";

export default function SiteNotFound() {
  return (
    <PageTransition>
      <main className="legal-page">
        <Image
          src="/brand/unmarked-icon-transparent.svg"
          alt=""
          width={72}
          height={72}
          unoptimized
        />
        <h1>This page is unmarked</h1>
        <p>
          <Link href="/">Return home</Link>
        </p>
      </main>
    </PageTransition>
  );
}
