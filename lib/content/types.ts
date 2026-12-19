import type { PortableTextBlock } from "@portabletext/types";

export const SECTIONS = ["news", "analysis", "scouting", "culture"] as const;
export type Section = (typeof SECTIONS)[number];

export const SERIES = [
  "under-the-radar",
  "by-the-numbers",
  "the-bigger-picture",
  "in-focus",
  "off-the-ball",
  "the-shortlist",
] as const;
export type Series = (typeof SERIES)[number];

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: string;
  portraitSrc?: string;
  portraitWidth?: number;
  portraitHeight?: number;
  focalX?: number;
  focalY?: number;
};

export type AuthorLink = {
  label: string;
  href: string;
};

export type Author = {
  id: string;
  name: string;
  slug: string;
  bio: string;
  photo?: ImageAsset;
  links: AuthorLink[];
};

export type SourceLink = {
  label: string;
  href: string;
  kind: "confirmed" | "report" | "data";
};

export type TagSet = {
  players: string[];
  clubs: string[];
  competitions: string[];
};

export type ScoutingSnapshot = {
  playerName: string;
  position: string;
  club: string;
  age?: string;
  observation: string;
  strengths: string[];
  limitations: string[];
  tacticalFit: string;
  watchNext: string;
};

export type StatHighlight = {
  value: string;
  unit: string;
  interpretation: string;
  period: string;
  source: string;
  sampleSize?: string;
};

export type BarComparison = {
  _type: "barComparison";
  _key: string;
  title: string;
  unit: string;
  period: string;
  source: string;
  sampleSize?: string;
  bars: { label: string; value: number }[];
};

export type StatCallout = {
  _type: "statCallout";
  _key: string;
  value: string;
  unit: string;
  interpretation: string;
  period: string;
  source: string;
  sampleSize?: string;
};

export type PullQuote = {
  _type: "pullQuote";
  _key: string;
  quote: string;
  attribution?: string;
};

export type InlineArt = {
  _type: "inlineArt";
  _key: string;
  image: ImageAsset;
};

export type ScoutingNote = {
  _type: "scoutingNote";
  _key: string;
  title: string;
  body: string;
};

export type ArticleBodyBlock =
  | PortableTextBlock
  | BarComparison
  | StatCallout
  | PullQuote
  | InlineArt
  | ScoutingNote;

export type ArticleStatus = "draft" | "published";

export type Article = {
  id: string;
  status: ArticleStatus;
  slug: string;
  title: string;
  deck: string;
  section: Section;
  series?: Series;
  author: Author;
  publishedAt: string;
  editedAt?: string;
  hero: ImageAsset;
  socialImage?: ImageAsset;
  body: ArticleBodyBlock[];
  sources: SourceLink[];
  correction?: string;
  seoTitle?: string;
  seoDescription?: string;
  tags: TagSet;
  whyItMatters?: string;
  scouting?: ScoutingSnapshot;
  statHighlight?: StatHighlight;
};

export type ArticleSummary = Omit<Article, "body" | "sources" | "correction"> & {
  readingMinutes: number;
};

export type HomepageCuration = {
  coverId?: string;
  scoutingId?: string;
  dataId?: string;
};

export type SiteSettings = {
  publicationName: string;
  slogan: string;
  description: string;
  contactEmail?: string;
  socials: { label: string; href: string }[];
};

export type HomepageData = {
  cover: ArticleSummary | null;
  latest: ArticleSummary[];
  scouting: ArticleSummary | null;
  data: ArticleSummary | null;
  more: ArticleSummary[];
  moreTotal: number;
};

export type SectionFeed = {
  section: Section;
  series?: Series;
  lead: ArticleSummary | null;
  items: ArticleSummary[];
  page: number;
  pageSize: number;
  total: number;
};

export type SearchResult = {
  query: string;
  items: ArticleSummary[];
};

export type ContentMode = "sample" | "sanity" | "unpublished" | "setup";

export type ContentAdapter = {
  getSettings(): Promise<SiteSettings>;
  getPublishedArticles(): Promise<Article[]>;
  getArticleBySlug(slug: string): Promise<Article | null>;
  getAuthorBySlug(slug: string): Promise<Author | null>;
  getAuthorArticles(slug: string): Promise<Article[]>;
  getHomepageCuration(): Promise<HomepageCuration>;
};
