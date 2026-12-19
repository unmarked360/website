import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "UNMARKED",
    template: "%s · UNMARKED",
  },
  description:
    "UNMARKED is an independent football media platform built around a love for the game and the details that often go unnoticed.",
  icons: {
    icon: "/brand/unmarked-icon-blue.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/UnmarkedDisplay-Variable.woff2"
          as="font"
          type="font/woff2"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
