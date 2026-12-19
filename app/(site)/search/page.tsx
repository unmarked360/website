import Link from "next/link";
import { EditionState } from "@/components/status/edition-state";
import { StoryCard } from "@/components/story/story-card";
import { currentMode, search } from "@/lib/content";
import { capQuery } from "@/lib/content/text";

export const revalidate = 60;

export const metadata = {
  title: "Search",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const mode = currentMode();
  if (mode === "setup" || mode === "unpublished") {
    return <EditionState mode={mode} />;
  }
  const raw = (await searchParams).q ?? "";
  const query = capQuery(raw);
  const result = query ? await search(query) : { query: "", items: [] };

  return (
    <main className="site-shell">
      <h1 className="article-title">Search</h1>
      <form className="search-form" action="/search" method="get">
        <label htmlFor="q">
          Search titles, decks, authors, players, clubs and competitions
        </label>
        <div>
          <input id="q" name="q" type="search" defaultValue={query} maxLength={80} />
          <button type="submit">Search</button>
          {query ? (
            <>
              {" "}
              <Link href="/search">Clear</Link>
            </>
          ) : null}
        </div>
      </form>
      {!query ? (
        <p className="empty-state">
          Enter a name, club or phrase. Accents and case are ignored.
        </p>
      ) : result.items.length === 0 ? (
        <p className="empty-state">No published stories match “{result.query}”.</p>
      ) : (
        <div className="section-feed">
          <p className="meta">
            {result.items.length} result{result.items.length === 1 ? "" : "s"} for “
            {result.query}”
          </p>
          {result.items.map((article) => (
            <StoryCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
}
