import Link from "next/link";
import { ArticleImage } from "@/components/media/article-image";
import { SECTION_LABELS, SERIES_LABELS } from "@/lib/content/labels";
import { formatDisplayDate } from "@/lib/content/text";
import type { ArticleSummary } from "@/lib/content/types";

export function StoryCard({
  article,
  compact = false,
}: {
  article: ArticleSummary;
  compact?: boolean;
}) {
  return (
    <article className={compact ? "latest-row" : "more-card"}>
      <Link href={`/stories/${article.slug}`} className="story-link">
        <ArticleImage
          image={article.hero}
          sizes={compact ? "96px" : "(max-width: 767px) 100vw, 33vw"}
          showCaption={!compact}
          className={compact ? "thumb" : undefined}
        />
      </Link>
      <div>
        <p className="meta">
          {SECTION_LABELS[article.section]}
          {article.series ? ` · ${SERIES_LABELS[article.series]}` : ""}
          {` · ${formatDisplayDate(article.publishedAt)}`}
        </p>
        <h3
          className="card-title"
          style={{ fontSize: compact ? "1.15rem" : "1.45rem", margin: "6px 0" }}
        >
          <Link href={`/stories/${article.slug}`} className="story-link">
            {article.title}
          </Link>
        </h3>
        {compact ? null : <p>{article.deck}</p>}
      </div>
    </article>
  );
}
