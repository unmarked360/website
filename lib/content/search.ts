import { capQuery, normalizeSearch, toSummary } from "./text";
import type { Article, SearchResult } from "./types";

function haystack(article: Article): string {
  return normalizeSearch(
    [
      article.title,
      article.deck,
      article.author.name,
      ...article.tags.players,
      ...article.tags.clubs,
      ...article.tags.competitions,
      article.scouting?.playerName ?? "",
      article.scouting?.club ?? "",
    ].join(" "),
  );
}

export function searchArticles(articles: Article[], rawQuery: string): SearchResult {
  const query = capQuery(rawQuery);
  const needle = normalizeSearch(query);
  if (!needle) {
    return { query, items: [] };
  }
  const items = articles
    .filter((article) => haystack(article).includes(needle))
    .map(toSummary);
  return { query, items };
}
