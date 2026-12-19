import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("UNMARKED")
    .items([
      S.listItem()
        .title("Homepage")
        .id("homepage")
        .child(S.document().schemaType("homepage").documentId("homepage")),
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.listItem()
        .title("Drafts")
        .child(
          S.documentList()
            .title("Drafts")
            .filter('_type == "article" && _id in path("drafts.**")'),
        ),
      S.listItem()
        .title("Published")
        .child(
          S.documentList()
            .title("Published")
            .filter('_type == "article" && !(_id in path("drafts.**"))')
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
      S.listItem()
        .title("Scheduled")
        .child(
          S.documentList()
            .title("Scheduled")
            .filter(
              '_type == "article" && !(_id in path("drafts.**")) && publishedAt > now()',
            ),
        ),
      S.documentTypeListItem("article").title("All articles"),
      S.documentTypeListItem("author").title("Authors"),
    ]);
