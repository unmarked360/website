"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/i18n/locale-provider";
import { PageTransition } from "@/components/motion/page-transition";
import { localizedPath } from "@/lib/i18n/config";

export default function SiteNotFound() {
  const { locale, dict } = useLocale();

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
        <h1>{dict.notFound.title}</h1>
        <p>
          <Link href={localizedPath(locale, "/")}>{dict.notFound.home}</Link>
        </p>
      </main>
    </PageTransition>
  );
}
