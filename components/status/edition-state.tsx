import Link from "next/link";
import type { ContentMode } from "@/lib/content/types";

export function EditionState({ mode }: { mode: ContentMode }) {
  if (mode === "setup") {
    return (
      <main className="site-shell setup-panel">
        <h1 className="article-title">Connect a Sanity project</h1>
        <p>
          This development edition is set to Sanity, but no project ID is configured.
          Add the values from <code>.env.example</code>, or remove
          <code> UNMARKED_CONTENT_MODE</code> to load the sample edition.
        </p>
      </main>
    );
  }

  return (
    <main className="site-shell setup-panel">
      <h1 className="article-title">This edition is not published</h1>
      <p>
        UNMARKED is not serving stories until a Sanity project is connected. Sample
        stories are never mixed into a production edition.
      </p>
      <p>
        <Link href="/about">About UNMARKED</Link>
      </p>
    </main>
  );
}
