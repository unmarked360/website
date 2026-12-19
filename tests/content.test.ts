import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getFixtureCatalog } from "../lib/content/fixture-adapter";
import { assembleHomepage, homepageIds } from "../lib/content/homepage";
import { filterPublicArticles, isPublicArticle } from "../lib/content/publish";
import { relatedArticles } from "../lib/content/related";
import { searchArticles } from "../lib/content/search";

const catalog = getFixtureCatalog();
const now = new Date("2026-12-18T12:00:00.000Z");
const published = filterPublicArticles(catalog.articles, now);

describe("publication filters", () => {
  it("excludes drafts and future stories", () => {
    assert.equal(
      published.some((article) => article.slug === "draft-should-never-appear"),
      false,
    );
    assert.equal(
      published.some((article) => article.slug === "future-should-never-appear-yet"),
      false,
    );
    const draft = catalog.articles.find((article) => article.status === "draft");
    const future = catalog.articles.find(
      (article) => article.id === "article-future-hidden",
    );
    assert.ok(draft);
    assert.ok(future);
    assert.equal(isPublicArticle(draft, now), false);
    assert.equal(isPublicArticle(future, now), false);
  });

  it("includes a scheduled story after its UTC time", () => {
    const future = catalog.articles.find(
      (article) => article.id === "article-future-hidden",
    );
    assert.ok(future);
    assert.equal(isPublicArticle(future, new Date("2099-01-01T00:00:00.000Z")), true);
  });
});

describe("homepage curation", () => {
  it("deduplicates reserved features before latest and more", () => {
    const home = assembleHomepage(published, {
      coverId: "article-cover-run",
      scoutingId: "article-scout-six",
      dataId: "article-data-shots",
    });
    const ids = homepageIds(home);
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(home.cover?.id, "article-cover-run");
    assert.equal(home.scouting?.id, "article-scout-six");
    assert.equal(home.data?.id, "article-data-shots");
    assert.equal(
      home.latest.some((item) => item.id === "article-cover-run"),
      false,
    );
  });

  it("falls back to the newest series article when a pick is absent", () => {
    const home = assembleHomepage(published, {});
    assert.ok(home.cover);
    assert.equal(home.scouting?.series, "under-the-radar");
    assert.equal(home.data?.series, "by-the-numbers");
  });
});

describe("search", () => {
  it("matches accents and case across tags", () => {
    const result = searchArticles(published, "elodie");
    assert.equal(
      result.items.some((item) => item.slug === "the-fullback-who-stopped-overlapping"),
      true,
    );
  });

  it("returns an empty list for a blank query", () => {
    assert.deepEqual(searchArticles(published, "   ").items, []);
  });
});

describe("related articles", () => {
  it("ranks shared tags ahead of section and excludes the current story", () => {
    const current = published.find((article) => article.id === "article-cover-run");
    assert.ok(current);
    const related = relatedArticles(current, published);
    assert.equal(
      related.some((item) => item.id === current.id),
      false,
    );
    assert.ok(related.length <= 3);
    assert.equal(related[0]?.tags.players.includes("Ivo Calder"), true);
  });
});
