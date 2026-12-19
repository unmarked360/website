import { NextStudio } from "next-sanity/studio";
import {
  metadata as studioMetadata,
  viewport as studioViewport,
} from "next-sanity/studio";
import config from "@/sanity.config";

export const dynamic = "force-static";
export const metadata = {
  ...studioMetadata,
  title: { absolute: "UNMARKED Studio" },
  robots: { index: false, follow: false },
};
export const viewport = studioViewport;

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <main style={{ padding: 24, fontFamily: "sans-serif" }}>
        <h1>Studio is not configured</h1>
        <p>
          Add NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET, then restart
          the development server. Local reading still works in sample mode.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
