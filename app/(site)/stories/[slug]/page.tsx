import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleImage } from "@/components/media/article-image";
import { EditionState } from "@/components/status/edition-state";
import { PortableBody } from "@/components/story/portable-body";
import { ShareTools } from "@/components/story/share-tools";
import { StoryCard } from "@/components/story/story-card";
import { currentMode, getArticle, getRelated } from "@/lib/content";
import { SECTION_LABELS, SERIES_LABELS } from "@/lib/content/labels";
import {
  formatDisplayDate,
  isUpdatedMeaningfully,
  readingMinutes,
} from "@/lib/content/text";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Story not found", robots: { index: false } };
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.deck;
  const image = article.socialImage?.src || article.hero.src;
  return {
    title,
    description,
    alternates: { canonical: `/stories/${article.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: absoluteUrl(`/stories/${article.slug}`),
      images: [{ url: image, alt: article.hero.alt }],
    },
  };
}

export default async function StoryPage({ params }: Props) {
  const mode = currentMode();
  if (mode === "setup" || mode === "unpublished") {
    return <EditionState mode={mode} />;
  }
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const related = await getRelated(article);
  const minutes = readingMinutes(article);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.deck,
    datePublished: article.publishedAt,
    dateModified: article.editedAt || article.publishedAt,
    author: { "@type": "Person", name: article.author.name },
    image: absoluteUrl(article.hero.src),
  };

  return (
    <main className="site-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="meta">
        <Link href={`/${article.section}`}>{SECTION_LABELS[article.section]}</Link>
        {article.series ? ` · ${SERIES_LABELS[article.series]}` : ""}
      </p>
      <h1 className="article-title" style={{ fontSize: "clamp(2.2rem, 5vw, 4.4rem)" }}>
        {article.title}
      </h1>
      <p>{article.deck}</p>
      <p className="meta">
        <Link href={`/author/${article.author.slug}`}>{article.author.name}</Link>
        {` · ${formatDisplayDate(article.publishedAt)}`}
        {isUpdatedMeaningfully(article.publishedAt, article.editedAt)
          ? ` · Updated ${formatDisplayDate(article.editedAt as string)}`
          : ""}
        {` · ${minutes} min read`}
      </p>
      <ArticleImage
        image={article.hero}
        priority
        sizes="(max-width: 767px) 100vw, 90vw"
      />

      {article.scouting ? (
        <aside>
          <h2 className="section-title">Player snapshot</h2>
          <p>
            <strong>{article.scouting.playerName}</strong> · {article.scouting.position}{" "}
            · {article.scouting.club}
            {article.scouting.age ? ` · ${article.scouting.age}` : ""}
          </p>
          <p>{article.scouting.observation}</p>
          <h3>Strengths</h3>
          <ul>
            {article.scouting.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Limitations</h3>
          <ul>
            {article.scouting.limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Tactical fit</h3>
          <p>{article.scouting.tacticalFit}</p>
          <h3>What to watch next</h3>
          <p>{article.scouting.watchNext}</p>
        </aside>
      ) : null}

      {article.whyItMatters ? (
        <aside>
          <h2 className="section-title">Why it matters</h2>
          <p>{article.whyItMatters}</p>
        </aside>
      ) : null}

      <PortableBody value={article.body} />

      {article.sources.length > 0 ? (
        <section>
          <h2 className="section-title">Sources</h2>
          <ul className="source-list">
            {article.sources.map((source) => (
              <li key={source.href}>
                <span className="meta">{source.kind}</span>{" "}
                <a href={source.href} rel="noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {article.correction ? (
        <aside>
          <h2 className="section-title">Correction</h2>
          <p>{article.correction}</p>
        </aside>
      ) : null}

      <ShareTools title={article.title} url={absoluteUrl(`/stories/${article.slug}`)} />

      {related.length > 0 ? (
        <section>
          <h2 className="section-title">Related stories</h2>
          {related.map((item) => (
            <StoryCard key={item.id} article={item} />
          ))}
        </section>
      ) : null}
    </main>
  );
}
