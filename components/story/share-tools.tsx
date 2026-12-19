"use client";

import { useState } from "react";

export function ShareTools({ title, url }: { title: string; url: string }) {
  const [message, setMessage] = useState("");

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        setMessage("Shared.");
      } catch {
        setMessage("Share cancelled.");
      }
      return;
    }
    await copy();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied.");
    } catch {
      setMessage("Could not copy the link.");
    }
  }

  return (
    <div className="share-row">
      <button type="button" onClick={share}>
        Share
      </button>{" "}
      <button type="button" onClick={copy}>
        Copy link
      </button>
      <p className="meta" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
