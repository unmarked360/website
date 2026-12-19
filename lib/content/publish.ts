import type { Article } from "./types";

export function isPublicArticle(article: Article, now: Date = new Date()): boolean {
  if (article.status !== "published") return false;
  const published = new Date(article.publishedAt).getTime();
  if (Number.isNaN(published)) return false;
  return published <= now.getTime();
}

export function filterPublicArticles(
  articles: Article[],
  now: Date = new Date(),
): Article[] {
  return articles
    .filter((article) => isPublicArticle(article, now))
    .sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}
