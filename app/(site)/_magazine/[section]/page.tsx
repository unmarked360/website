import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleImage } from "@/components/media/article-image";
import { EditionState } from "@/components/status/edition-state";
import { StoryCard } from "@/components/story/story-card";
import { currentMode, getSectionFeed } from "@/lib/content";
import {
  SECTION_LABELS,
  SERIES,
  SERIES_LABELS,
  isSection,
  isSeries,
} from "@/lib/content/labels";

export const revalidate = 60;

type Props = {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ series?: string; page?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  if (!isSection(section)) return { title: "Page not found", robots: { index: false } };
  return {
    title: SECTION_LABELS[section],
    description: `${SECTION_LABELS[section]} from UNMARKED.`,
    alternates: { canonical: `/${section}` },
  };
}

export default async function SectionPage({ params, searchParams }: Props) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  const mode = currentMode();
  if (mode === "setup" || mode === "unpublished") {
    return <EditionState mode={mode} />;
  }

  const query = await searchParams;
  const series = query.series && isSeries(query.series) ? query.series : undefined;
  const page = Math.max(1, Number(query.page || "1") || 1);
  const feed = await getSectionFeed(section, { series, page });
  const totalPages = Math.max(1, Math.ceil(feed.total / feed.pageSize));

  function hrefFor(nextPage: number, nextSeries?: string) {
    const params = new URLSearchParams();
    if (nextSeries) params.set("series", nextSeries);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    return qs ? `/${section}?${qs}` : `/${section}`;
  }

  return (
    <main className="site-shell">
      <h1 className="article-title" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
        {SECTION_LABELS[section]}
      </h1>
      <p className="meta">Filter by series</p>
      <p className="section-filter">
        <Link href={hrefFor(1)} aria-current={!series ? "page" : undefined}>
          All
        </Link>
        {SERIES.map((item) => (
          <span key={item}>
            {" · "}
            <Link
              href={hrefFor(1, item)}
              aria-current={series === item ? "page" : undefined}
            >
              {SERIES_LABELS[item]}
            </Link>
          </span>
        ))}
      </p>

      {feed.lead ? (
        <section className="site-grid" aria-labelledby="section-lead">
          <div className="span-8">
            <ArticleImage
              image={feed.lead.hero}
              priority
              sizes="(max-width: 767px) 100vw, 66vw"
            />
          </div>
          <div className="span-4">
            <p className="meta">
              {feed.lead.series
                ? SERIES_LABELS[feed.lead.series]
                : SECTION_LABELS[section]}
            </p>
            <h2
              id="section-lead"
              className="article-title"
              style={{ fontSize: "2rem" }}
            >
              <Link href={`/stories/${feed.lead.slug}`}>{feed.lead.title}</Link>
            </h2>
            <p>{feed.lead.deck}</p>
          </div>
        </section>
      ) : (
        <p className="empty-state">No published stories in this view.</p>
      )}

      <div className="section-feed">
        {feed.items.map((article) => (
          <StoryCard key={article.id} article={article} />
        ))}
      </div>

      {totalPages > 1 ? (
        <p className="meta">
          {page > 1 ? <Link href={hrefFor(page - 1, series)}>Previous</Link> : null}
          {` Page ${page} of ${totalPages} `}
          {page < totalPages ? (
            <Link href={hrefFor(page + 1, series)}>Next</Link>
          ) : null}
        </p>
      ) : null}
    </main>
  );
}
