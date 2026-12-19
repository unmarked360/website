import { defineField, defineType } from "sanity";

export const homepageType = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  fields: [
    defineField({
      name: "cover",
      type: "reference",
      to: [{ type: "article" }],
    }),
    defineField({
      name: "scoutingPick",
      type: "reference",
      to: [{ type: "article" }],
    }),
    defineField({
      name: "dataPick",
      type: "reference",
      to: [{ type: "article" }],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Homepage curation" };
    },
  },
});

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "publicationName",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slogan",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "contactEmail", type: "string" }),
    defineField({
      name: "socials",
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
              name: "href",
              type: "url",
              validation: (rule) => rule.required().uri({ scheme: ["http", "https"] }),
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site settings" };
    },
  },
});
