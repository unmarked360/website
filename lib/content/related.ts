import { toSummary } from "./text";
import type { Article, ArticleSummary } from "./types";

function overlap(a: string[], b: string[]): number {
  const set = new Set(a.map((value) => value.toLowerCase()));
  return b.filter((value) => set.has(value.toLowerCase())).length;
}

function tagScore(current: Article, candidate: Article): number {
  return (
    overlap(current.tags.players, candidate.tags.players) * 5 +
    overlap(current.tags.clubs, candidate.tags.clubs) * 3 +
    overlap(current.tags.competitions, candidate.tags.competitions) * 2
  );
}

export function relatedArticles(
  current: Article,
  articles: Article[],
  limit = 3,
): ArticleSummary[] {
  return articles
    .filter((article) => article.id !== current.id)
    .map((article) => ({
      article,
      tags: tagScore(current, article),
      section: article.section === current.section ? 1 : 0,
      time: new Date(article.publishedAt).getTime(),
    }))
    .sort((a, b) => {
      if (b.tags !== a.tags) return b.tags - a.tags;
      if (b.section !== a.section) return b.section - a.section;
      return b.time - a.time;
    })
    .slice(0, limit)
    .map((entry) => toSummary(entry.article));
}
