import { toSummary } from "./text";
import type {
  Article,
  ArticleSummary,
  HomepageCuration,
  HomepageData,
  Series,
} from "./types";

function newestBySeries(articles: Article[], series: Series): Article | undefined {
  return articles.find((article) => article.series === series);
}

function pickArticle(
  articles: Article[],
  preferredId: string | undefined,
  series: Series,
): Article | undefined {
  if (preferredId) {
    const preferred = articles.find((article) => article.id === preferredId);
    if (preferred) return preferred;
  }
  return newestBySeries(articles, series);
}

export function assembleHomepage(
  articles: Article[],
  curation: HomepageCuration,
  moreCount = 6,
): HomepageData {
  const reserved = new Set<string>();

  const cover =
    (curation.coverId
      ? articles.find((article) => article.id === curation.coverId)
      : undefined) ?? articles[0];
  if (cover) reserved.add(cover.id);

  const scouting = pickArticle(
    articles.filter((article) => !reserved.has(article.id)),
    curation.scoutingId,
    "under-the-radar",
  );
  if (scouting) reserved.add(scouting.id);

  const data = pickArticle(
    articles.filter((article) => !reserved.has(article.id)),
    curation.dataId,
    "by-the-numbers",
  );
  if (data) reserved.add(data.id);

  const remainder = articles.filter((article) => !reserved.has(article.id));
  const latest = remainder.slice(0, 4);
  for (const article of latest) reserved.add(article.id);

  const morePool = articles.filter((article) => !reserved.has(article.id));
  const more = morePool.slice(0, moreCount);

  return {
    cover: cover ? toSummary(cover) : null,
    latest: latest.map(toSummary),
    scouting: scouting ? toSummary(scouting) : null,
    data: data ? toSummary(data) : null,
    more: more.map(toSummary),
    moreTotal: morePool.length,
  };
}

export function homepageIds(data: HomepageData): string[] {
  const ids: string[] = [];
  const push = (item: ArticleSummary | null) => {
    if (item) ids.push(item.id);
  };
  push(data.cover);
  data.latest.forEach((item) => ids.push(item.id));
  push(data.scouting);
  push(data.data);
  data.more.forEach((item) => ids.push(item.id));
  return ids;
}
