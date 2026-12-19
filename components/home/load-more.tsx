"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { StoryCard } from "@/components/story/story-card";
import type { ArticleSummary } from "@/lib/content/types";

const STORAGE_KEY = "unmarked-home-more";
const STORE_EVENT = "unmarked-more";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(STORE_EVENT, onStoreChange);
  return () => window.removeEventListener(STORE_EVENT, onStoreChange);
}

function readSavedRaw(): string {
  return sessionStorage.getItem(STORAGE_KEY) ?? "";
}

function parseSaved(raw: string, initial: ArticleSummary[]): ArticleSummary[] | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as ArticleSummary[];
    return parsed.length > initial.length ? parsed : null;
  } catch {
    return null;
  }
}

export function LoadMore({
  initial,
  total,
}: {
  initial: ArticleSummary[];
  total: number;
}) {
  const [pending, setPending] = useState(false);
  const [appended, setAppended] = useState<ArticleSummary[] | null>(null);
  const savedRaw = useSyncExternalStore(subscribe, readSavedRaw, () => "");
  const saved = useMemo(() => parseSaved(savedRaw, initial), [savedRaw, initial]);
  const items = appended ?? saved ?? initial;

  async function loadMore() {
    setPending(true);
    try {
      const response = await fetch(`/api/more-stories?offset=${items.length}&limit=6`);
      const data = (await response.json()) as { items: ArticleSummary[] };
      const next = [...items, ...data.items];
      setAppended(next);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORE_EVENT));
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <div className="more-grid site-grid">
        {items.map((article) => (
          <div key={article.id} className="span-4">
            <StoryCard article={article} />
          </div>
        ))}
      </div>
      {items.length < total ? (
        <p>
          <button
            className="load-more"
            type="button"
            onClick={loadMore}
            disabled={pending}
          >
            {pending ? "Loading…" : "Load more"}
          </button>
        </p>
      ) : null}
    </div>
  );
}
