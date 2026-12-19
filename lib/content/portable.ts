import type { PortableTextBlock } from "@portabletext/types";
import type {
  ArticleBodyBlock,
  BarComparison,
  ImageAsset,
  InlineArt,
  PullQuote,
  ScoutingNote,
  StatCallout,
} from "./types";

let keyCount = 0;

function key(prefix: string): string {
  keyCount += 1;
  return `${prefix}-${keyCount}`;
}

export function resetPortableKeys(): void {
  keyCount = 0;
}

export function paragraph(text: string, marks: string[] = []): PortableTextBlock {
  return {
    _type: "block",
    _key: key("p"),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: key("s"), text, marks }],
  };
}

export function heading(text: string, level: 2 | 3 = 2): PortableTextBlock {
  return {
    _type: "block",
    _key: key("h"),
    style: level === 2 ? "h2" : "h3",
    markDefs: [],
    children: [{ _type: "span", _key: key("s"), text, marks: [] }],
  };
}

export function bullet(text: string): PortableTextBlock {
  return {
    _type: "block",
    _key: key("li"),
    style: "normal",
    listItem: "bullet",
    level: 1,
    markDefs: [],
    children: [{ _type: "span", _key: key("s"), text, marks: [] }],
  };
}

export function numbered(text: string): PortableTextBlock {
  return {
    _type: "block",
    _key: key("li"),
    style: "normal",
    listItem: "number",
    level: 1,
    markDefs: [],
    children: [{ _type: "span", _key: key("s"), text, marks: [] }],
  };
}

export function quote(text: string): PortableTextBlock {
  return {
    _type: "block",
    _key: key("q"),
    style: "blockquote",
    markDefs: [],
    children: [{ _type: "span", _key: key("s"), text, marks: [] }],
  };
}

export function pullQuote(quoteText: string, attribution?: string): PullQuote {
  return { _type: "pullQuote", _key: key("pq"), quote: quoteText, attribution };
}

export function statCallout(input: Omit<StatCallout, "_type" | "_key">): StatCallout {
  return { _type: "statCallout", _key: key("st"), ...input };
}

export function barComparison(
  input: Omit<BarComparison, "_type" | "_key">,
): BarComparison {
  return { _type: "barComparison", _key: key("bar"), ...input };
}

export function inlineArt(image: ImageAsset): InlineArt {
  return { _type: "inlineArt", _key: key("art"), image };
}

export function scoutingNote(title: string, body: string): ScoutingNote {
  return { _type: "scoutingNote", _key: key("sn"), title, body };
}

export function bodyOf(blocks: ArticleBodyBlock[]): ArticleBodyBlock[] {
  return blocks;
}
