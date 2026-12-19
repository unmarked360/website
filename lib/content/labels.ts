import { SERIES, type Section, type Series } from "./types";

export { SERIES };

export const SECTION_LABELS: Record<Section, string> = {
  news: "News",
  analysis: "Analysis",
  scouting: "Scouting",
  culture: "Culture",
};

export const SERIES_LABELS: Record<Series, string> = {
  "under-the-radar": "Under the Radar",
  "by-the-numbers": "By the Numbers",
  "the-bigger-picture": "The Bigger Picture",
  "in-focus": "In Focus",
  "off-the-ball": "Off the Ball",
  "the-shortlist": "The Shortlist",
};

export const SERIES_SUMMARIES: Record<Series, string> = {
  "under-the-radar": "Emerging talent, watched before the crowd arrives.",
  "by-the-numbers": "A figure, a period, a source, and what it might mean.",
  "the-bigger-picture": "Context around a result, a role, or a decision.",
  "in-focus": "One person, examined closely.",
  "off-the-ball": "Culture, business, and the game around the match.",
  "the-shortlist": "Players grouped around one scouting question.",
};

export function isSection(value: string): value is Section {
  return (["news", "analysis", "scouting", "culture"] as string[]).includes(value);
}

export function isSeries(value: string): value is Series {
  return (
    [
      "under-the-radar",
      "by-the-numbers",
      "the-bigger-picture",
      "in-focus",
      "off-the-ball",
      "the-shortlist",
    ] as string[]
  ).includes(value);
}
