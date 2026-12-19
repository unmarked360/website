import Link from "next/link";
import { HANDLE, INSTAGRAM_URL } from "@/lib/site";

const LINKS = [
  { href: "/#series", label: "Series" },
  { href: "/#newsletter", label: "Newsletter" },
];

export function NavLinks({ className }: { className?: string }) {
  return (
    <>
      {LINKS.map((link) => (
        <Link key={link.href} href={link.href} className={className}>
          {link.label}
        </Link>
      ))}
      <a href={INSTAGRAM_URL} className={className} rel="noreferrer">
        {HANDLE}
      </a>
    </>
  );
}
