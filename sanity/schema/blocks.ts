import { defineField, defineType } from "sanity";

export const inlineArtType = defineType({
  name: "inlineArt",
  title: "Inline art",
  type: "object",
  fields: [
    defineField({
      name: "image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "caption", type: "string" }),
        defineField({ name: "credit", type: "string" }),
      ],
      validation: (rule) => rule.required(),
    }),
  ],
});

export const pullQuoteType = defineType({
  name: "pullQuote",
  title: "Pull quote",
  type: "object",
  fields: [
    defineField({
      name: "quote",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "attribution", type: "string" }),
  ],
});

export const statCalloutType = defineType({
  name: "statCallout",
  title: "Stat callout",
  type: "object",
  fields: [
    defineField({
      name: "value",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "unit",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "interpretation",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "period",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "source",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "sampleSize", type: "string" }),
  ],
});

export const barComparisonType = defineType({
  name: "barComparison",
  title: "Bar comparison",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "unit",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "period",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "source",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "sampleSize", type: "string" }),
    defineField({
      name: "bars",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "value",
              type: "number",
              validation: (rule) => rule.required(),
            }),
          ],
        },
      ],
      validation: (rule) => rule.required().min(2),
    }),
  ],
});

export const scoutingNoteType = defineType({
  name: "scoutingNote",
  title: "Scouting note",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
});

export const scoutingSnapshotType = defineType({
  name: "scoutingSnapshot",
  title: "Scouting snapshot",
  type: "object",
  fields: [
    defineField({
      name: "playerName",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "position",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "club",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "age", type: "string" }),
    defineField({
      name: "observation",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "strengths",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "limitations",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "tacticalFit",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "watchNext",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
});

export const statHighlightType = defineType({
  name: "statHighlight",
  title: "Statistical highlight",
  type: "object",
  fields: [
    defineField({
      name: "value",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "unit",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "interpretation",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "period",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "source",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "sampleSize", type: "string" }),
  ],
});
