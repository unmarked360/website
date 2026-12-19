import { articleType } from "./article";
import { authorType } from "./author";
import {
  barComparisonType,
  inlineArtType,
  pullQuoteType,
  scoutingNoteType,
  scoutingSnapshotType,
  statCalloutType,
  statHighlightType,
} from "./blocks";
import { homepageType, siteSettingsType } from "./singletons";

export const schemaTypes = [
  articleType,
  authorType,
  homepageType,
  siteSettingsType,
  inlineArtType,
  pullQuoteType,
  statCalloutType,
  barComparisonType,
  scoutingNoteType,
  scoutingSnapshotType,
  statHighlightType,
];
