import { assembleHomepage } from "./homepage";
import { createFixtureAdapter } from "./fixture-adapter";
import { getContentMode } from "./mode";
import { relatedArticles } from "./related";
import { createSanityAdapter } from "./sanity-adapter";
import { searchArticles } from "./search";
import { toSummary } from "./text";
import type {
  Article,
  ArticleSummary,
  Author,
  ContentAdapter,
  ContentMode,
  HomepageData,
  SearchResult,
  Section,
  SectionFeed,
  Series,
  SiteSettings,
} from "./types";

export { getContentMode, isSampleMode } from "./mode";
export { assembleHomepage, homepageIds } from "./homepage";
export { relatedArticles } from "./related";
export { searchArticles } from "./search";
export { filterPublicArticles, isPublicArticle } from "./publish";
export type * from "./types";

const PAGE_SIZE = 8;

export function getAdapter(): ContentAdapter | null {
  const mode = getContentMode();
  if (mode === "sample") return createFixtureAdapter();
  if (mode === "sanity") return createSanityAdapter();
  return null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const adapter = getAdapter();
  if (!adapter) {
    return {
      publicationName: "UNMARKED",
      slogan: "Football through an unmarked lens.",
      description: "An independent football magazine.",
      socials: [],
    };
  }
  return adapter.getSettings();
}

export async function getHomepage(moreCount = 6): Promise<HomepageData> {
  const adapter = getAdapter();
  if (!adapter) {
    return {
      cover: null,
      latest: [],
      scouting: null,
      data: null,
      more: [],
      moreTotal: 0,
    };
  }
  const [articles, curation] = await Promise.all([
    adapter.getPublishedArticles(),
    adapter.getHomepageCuration(),
  ]);
  return assembleHomepage(articles, curation, moreCount);
}

export async function getMoreStories(
  offset: number,
  limit: number,
): Promise<ArticleSummary[]> {
  const data = await getHomepage(Number.MAX_SAFE_INTEGER);
  return data.more.slice(offset, offset + limit);
}

export async function getArticle(slug: string): Promise<Article | null> {
  const adapter = getAdapter();
  if (!adapter) return null;
  return adapter.getArticleBySlug(slug);
}

export async function getRelated(article: Article): Promise<ArticleSummary[]> {
  const adapter = getAdapter();
  if (!adapter) return [];
  const articles = await adapter.getPublishedArticles();
  return relatedArticles(article, articles);
}

export async function getSectionFeed(
  section: Section,
  options: { series?: Series; page?: number } = {},
): Promise<SectionFeed> {
  const adapter = getAdapter();
  const page = Math.max(1, options.page ?? 1);
  if (!adapter) {
    return {
      section,
      series: options.series,
      lead: null,
      items: [],
      page,
      pageSize: PAGE_SIZE,
      total: 0,
    };
  }
  const articles = (await adapter.getPublishedArticles()).filter((article) => {
    if (article.section !== section) return false;
    if (options.series && article.series !== options.series) return false;
    return true;
  });
  const lead = articles[0] ?? null;
  const rest = articles.slice(1);
  const start = (page - 1) * PAGE_SIZE;
  return {
    section,
    series: options.series,
    lead: lead ? toSummary(lead) : null,
    items: rest.slice(start, start + PAGE_SIZE).map(toSummary),
    page,
    pageSize: PAGE_SIZE,
    total: rest.length,
  };
}

export async function search(query: string): Promise<SearchResult> {
  const adapter = getAdapter();
  if (!adapter) return { query, items: [] };
  const articles = await adapter.getPublishedArticles();
  return searchArticles(articles, query);
}

export async function getAuthor(slug: string): Promise<{
  author: Author;
  articles: ArticleSummary[];
} | null> {
  const adapter = getAdapter();
  if (!adapter) return null;
  const author = await adapter.getAuthorBySlug(slug);
  if (!author) return null;
  const articles = await adapter.getAuthorArticles(slug);
  return { author, articles: articles.map(toSummary) };
}

export async function getSitemapArticles(): Promise<Article[]> {
  const adapter = getAdapter();
  if (!adapter) return [];
  return adapter.getPublishedArticles();
}

export function currentMode(): ContentMode {
  return getContentMode();
}
