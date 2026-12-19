import { defineArrayMember, defineField, defineType } from "sanity";

export const articleType = defineType({
  name: "article",
  title: "Article",
  type: "document",
  groups: [
    { name: "editorial", title: "Editorial", default: true },
    { name: "body", title: "Body" },
    { name: "meta", title: "Meta" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "editorial",
      validation: (rule) => rule.required().min(8),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "editorial",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "deck",
      type: "text",
      rows: 3,
      group: "editorial",
      validation: (rule) => rule.required().min(20),
    }),
    defineField({
      name: "section",
      type: "string",
      group: "editorial",
      options: {
        list: [
          { title: "News", value: "news" },
          { title: "Analysis", value: "analysis" },
          { title: "Scouting", value: "scouting" },
          { title: "Culture", value: "culture" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "series",
      type: "string",
      group: "editorial",
      options: {
        list: [
          { title: "Under the Radar", value: "under-the-radar" },
          { title: "By the Numbers", value: "by-the-numbers" },
          { title: "The Bigger Picture", value: "the-bigger-picture" },
          { title: "In Focus", value: "in-focus" },
          { title: "Off the Ball", value: "off-the-ball" },
          { title: "The Shortlist", value: "the-shortlist" },
        ],
      },
    }),
    defineField({
      name: "author",
      type: "reference",
      to: [{ type: "author" }],
      group: "editorial",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      group: "editorial",
      description:
        "Public pages show this story only after this UTC time. A future date schedules the story.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "editedAt",
      type: "datetime",
      group: "editorial",
    }),
    defineField({
      name: "hero",
      type: "image",
      group: "editorial",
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
    defineField({
      name: "body",
      type: "array",
      group: "body",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subhead", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    type: "url",
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto"],
                      }),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({ type: "inlineArt" }),
        defineArrayMember({ type: "pullQuote" }),
        defineArrayMember({ type: "statCallout" }),
        defineArrayMember({ type: "barComparison" }),
        defineArrayMember({ type: "scoutingNote" }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "whyItMatters",
      type: "text",
      group: "body",
      rows: 3,
    }),
    defineField({
      name: "scouting",
      type: "scoutingSnapshot",
      group: "body",
    }),
    defineField({
      name: "statHighlight",
      type: "statHighlight",
      group: "body",
    }),
    defineField({
      name: "sources",
      type: "array",
      group: "meta",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              type: "url",
              validation: (rule) => rule.required().uri({ scheme: ["http", "https"] }),
            }),
            defineField({
              name: "kind",
              type: "string",
              options: {
                list: [
                  { title: "Confirmed", value: "confirmed" },
                  { title: "Report", value: "report" },
                  { title: "Data", value: "data" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({ name: "correction", type: "text", group: "meta", rows: 3 }),
    defineField({
      name: "tags",
      type: "object",
      group: "meta",
      fields: [
        defineField({ name: "players", type: "array", of: [{ type: "string" }] }),
        defineField({ name: "clubs", type: "array", of: [{ type: "string" }] }),
        defineField({ name: "competitions", type: "array", of: [{ type: "string" }] }),
      ],
    }),
    defineField({ name: "seoTitle", type: "string", group: "meta" }),
    defineField({ name: "seoDescription", type: "text", rows: 3, group: "meta" }),
    defineField({
      name: "socialArt",
      type: "image",
      group: "meta",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", section: "section", media: "hero", date: "publishedAt" },
    prepare({ title, section, media, date }) {
      return {
        title,
        subtitle: [
          section,
          date ? new Date(date).toISOString().slice(0, 10) : "No date",
        ]
          .filter(Boolean)
          .join(" · "),
        media,
      };
    },
  },
});
