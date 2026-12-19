import {
  fixtureArticles,
  fixtureAuthors,
  fixtureCuration,
  fixtureSettings,
} from "./fixture-data";
import { filterPublicArticles, isPublicArticle } from "./publish";
import type { Article, Author, ContentAdapter } from "./types";

export function createFixtureAdapter(
  now: () => Date = () => new Date(),
): ContentAdapter {
  return {
    async getSettings() {
      return fixtureSettings;
    },
    async getPublishedArticles() {
      return filterPublicArticles(fixtureArticles, now());
    },
    async getArticleBySlug(slug: string) {
      const article = fixtureArticles.find((item) => item.slug === slug);
      if (!article || !isPublicArticle(article, now())) return null;
      return article;
    },
    async getAuthorBySlug(slug: string) {
      return fixtureAuthors.find((author) => author.slug === slug) ?? null;
    },
    async getAuthorArticles(slug: string) {
      return filterPublicArticles(fixtureArticles, now()).filter(
        (article) => article.author.slug === slug,
      );
    },
    async getHomepageCuration() {
      return fixtureCuration;
    },
  };
}

export function getFixtureCatalog(): {
  articles: Article[];
  authors: Author[];
} {
  return { articles: fixtureArticles, authors: fixtureAuthors };
}
