import { createClient, type SanityClient } from "@sanity/client";
import { filterPublicArticles } from "./publish";
import type {
  Article,
  ArticleBodyBlock,
  Author,
  ContentAdapter,
  HomepageCuration,
  ImageAsset,
  SiteSettings,
  SourceLink,
} from "./types";

const articleProjection = `{
  "id": _id,
  "status": "published",
  "slug": slug.current,
  title,
  deck,
  section,
  series,
  publishedAt,
  editedAt,
  "hero": hero{
    alt,
    caption,
    credit,
    "src": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    "focalX": hotspot.x,
    "focalY": hotspot.y
  },
  "socialImage": socialArt{
    alt,
    "src": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  body,
  sources,
  correction,
  seoTitle,
  seoDescription,
  tags,
  whyItMatters,
  scouting,
  statHighlight,
  "author": author->{
    "id": _id,
    name,
    "slug": slug.current,
    bio,
    "photo": photo{
      alt,
      "src": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    links
  }
}`;

type SanityImage = {
  alt?: string;
  caption?: string;
  credit?: string;
  src?: string;
  width?: number;
  height?: number;
  focalX?: number;
  focalY?: number;
};

function mapImage(image: SanityImage | undefined, fallbackAlt: string): ImageAsset {
  return {
    src: image?.src || "/art/og-default.svg",
    alt: image?.alt || fallbackAlt,
    width: image?.width || 1600,
    height: image?.height || 1000,
    caption: image?.caption,
    credit: image?.credit,
    focalX: image?.focalX != null ? image.focalX * 100 : 50,
    focalY: image?.focalY != null ? image.focalY * 100 : 50,
  };
}

function getClient(): SanityClient {
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-18",
    useCdn: false,
    perspective: "published",
    token: process.env.SANITY_API_READ_TOKEN || undefined,
  });
}

function mapAuthor(raw: Author | null | undefined): Author {
  return {
    id: raw?.id || "unknown-author",
    name: raw?.name || "UNMARKED desk",
    slug: raw?.slug || "unmarked-desk",
    bio: raw?.bio || "",
    photo: raw?.photo?.src
      ? {
          src: raw.photo.src,
          alt: raw.photo.alt || raw.name,
          width: raw.photo.width || 800,
          height: raw.photo.height || 800,
        }
      : undefined,
    links: raw?.links ?? [],
  };
}

function mapBody(body: unknown): ArticleBodyBlock[] {
  if (!Array.isArray(body)) return [];
  return body.map((block) => {
    if (!block || typeof block !== "object") return block as ArticleBodyBlock;
    const item = block as Record<string, unknown>;
    if (item._type === "inlineArt") {
      const image = item.image as SanityImage | undefined;
      return {
        _type: "inlineArt",
        _key: String(item._key || "art"),
        image: mapImage(image, image?.alt || "Inline artwork"),
      };
    }
    return item as ArticleBodyBlock;
  });
}

function mapArticle(raw: Record<string, unknown>): Article {
  const author = mapAuthor(raw.author as Author);
  const title = String(raw.title || "");
  return {
    id: String(raw.id),
    status: "published",
    slug: String(raw.slug || ""),
    title,
    deck: String(raw.deck || ""),
    section: raw.section as Article["section"],
    series: (raw.series as Article["series"]) || undefined,
    author,
    publishedAt: String(raw.publishedAt),
    editedAt: raw.editedAt ? String(raw.editedAt) : undefined,
    hero: mapImage(raw.hero as SanityImage, title),
    socialImage: raw.socialImage
      ? mapImage(raw.socialImage as SanityImage, title)
      : undefined,
    body: mapBody(raw.body),
    sources: (raw.sources as SourceLink[]) || [],
    correction: raw.correction ? String(raw.correction) : undefined,
    seoTitle: raw.seoTitle ? String(raw.seoTitle) : undefined,
    seoDescription: raw.seoDescription ? String(raw.seoDescription) : undefined,
    tags: {
      players: ((raw.tags as Article["tags"])?.players ?? []) as string[],
      clubs: ((raw.tags as Article["tags"])?.clubs ?? []) as string[],
      competitions: ((raw.tags as Article["tags"])?.competitions ?? []) as string[],
    },
    whyItMatters: raw.whyItMatters ? String(raw.whyItMatters) : undefined,
    scouting: raw.scouting as Article["scouting"],
    statHighlight: raw.statHighlight as Article["statHighlight"],
  };
}

export function createSanityAdapter(): ContentAdapter {
  const client = getClient();

  return {
    async getSettings() {
      const settings = await client.fetch<SiteSettings | null>(
        `*[_type == "siteSettings"][0]{
          publicationName,
          slogan,
          description,
          contactEmail,
          socials
        }`,
      );
      return (
        settings ?? {
          publicationName: "UNMARKED",
          slogan: "Football through an unmarked lens.",
          description: "An independent football magazine.",
          socials: [],
        }
      );
    },
    async getPublishedArticles() {
      const now = new Date().toISOString();
      const rows = await client.fetch<Record<string, unknown>[]>(
        `*[_type == "article" && defined(slug.current) && defined(publishedAt) && publishedAt <= $now] | order(publishedAt desc) ${articleProjection}`,
        { now },
      );
      return filterPublicArticles(rows.map(mapArticle));
    },
    async getArticleBySlug(slug: string) {
      const now = new Date().toISOString();
      const row = await client.fetch<Record<string, unknown> | null>(
        `*[_type == "article" && slug.current == $slug && defined(publishedAt) && publishedAt <= $now][0] ${articleProjection}`,
        { slug, now },
      );
      return row ? mapArticle(row) : null;
    },
    async getAuthorBySlug(slug: string) {
      const row = await client.fetch<Author | null>(
        `*[_type == "author" && slug.current == $slug][0]{
          "id": _id,
          name,
          "slug": slug.current,
          bio,
          "photo": photo{
            alt,
            "src": asset->url,
            "width": asset->metadata.dimensions.width,
            "height": asset->metadata.dimensions.height
          },
          links
        }`,
        { slug },
      );
      return row ? mapAuthor(row) : null;
    },
    async getAuthorArticles(slug: string) {
      const articles = await this.getPublishedArticles();
      return articles.filter((article) => article.author.slug === slug);
    },
    async getHomepageCuration() {
      const curation = await client.fetch<HomepageCuration | null>(
        `*[_type == "homepage"][0]{
          "coverId": cover._ref,
          "scoutingId": scoutingPick._ref,
          "dataId": dataPick._ref
        }`,
      );
      return curation ?? {};
    },
  };
}
