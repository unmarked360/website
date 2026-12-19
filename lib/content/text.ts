import type { Article, ArticleBodyBlock, ArticleSummary } from "./types";

const WORDS_PER_MINUTE = 220;

export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function capQuery(value: string, max = 80): string {
  return value.trim().slice(0, max);
}

export function portableTextToPlain(blocks: ArticleBodyBlock[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block._type === "block" && "children" in block) {
      const text = (block.children ?? [])
        .map((child) => ("text" in child ? String(child.text ?? "") : ""))
        .join("");
      if (text) parts.push(text);
    } else if (block._type === "pullQuote" && "quote" in block) {
      parts.push(block.quote);
    } else if (block._type === "statCallout" && "value" in block) {
      parts.push(`${block.value} ${block.unit} ${block.interpretation}`);
    } else if (block._type === "barComparison" && "bars" in block) {
      parts.push(block.title);
      for (const bar of block.bars) {
        parts.push(`${bar.label} ${bar.value}`);
      }
    } else if (block._type === "scoutingNote" && "body" in block) {
      parts.push(`${block.title} ${block.body}`);
    } else if (block._type === "inlineArt" && "image" in block) {
      parts.push(block.image.alt);
    }
  }
  return parts.join(" ");
}

export function readingMinutes(
  article: Pick<Article, "title" | "deck" | "body">,
): number {
  const text = `${article.title} ${article.deck} ${portableTextToPlain(article.body)}`;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function toSummary(article: Article): ArticleSummary {
  const { body, sources, correction, ...rest } = article;
  void body;
  void sources;
  void correction;
  return {
    ...rest,
    readingMinutes: readingMinutes(article),
  };
}

export function formatDisplayDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function isUpdatedMeaningfully(publishedAt: string, editedAt?: string): boolean {
  if (!editedAt) return false;
  return (
    new Date(editedAt).getTime() - new Date(publishedAt).getTime() > 60 * 60 * 1000
  );
}
