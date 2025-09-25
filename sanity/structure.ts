import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      // Parent folder for Home page sections
      S.listItem()
        .title("Sections")
        .child(
          S.list()
            .title("Home Sections")
            .items([
              S.listItem()
                .title("Hero")
                .child(S.documentTypeList("hero").title("Hero")),
              S.listItem()
                .title("Navbar")
                .child(S.documentTypeList("navbar").title("Navbar")),
              S.listItem()
                .title("Services")
                .child(S.documentTypeList("services").title("Services")),
              S.listItem()
                .title("Compliance Section")
                .child(
                  S.documentTypeList("complianceSection").title(
                    "Compliance Section"
                  )
                ),
              S.listItem()
                .title("FAQ Section")
                .child(S.documentTypeList("faqSection").title("FAQ Section")),
              S.listItem()
                .title("Tech Section")
                .child(S.documentTypeList("techSection").title("Tech Section")),
              S.listItem()
                .title("Sponsers")
                .child(S.documentTypeList("sponsers").title("Sponsers")),
              S.listItem()
                .title("Footer")
                .child(S.documentTypeList("footer").title("Footer")),
            ])
        ),

      S.listItem()
        .title("Blogs")
        .child(
          S.list()
            .title("Blog Content")
            .items([
              S.listItem()
                .title("Header Blog")
                .child(S.documentTypeList("headerBlog").title("Header Blog")),
              S.listItem()
                .title("Blog")
                .child(S.documentTypeList("blog").title("Blog")),
              S.listItem()
                .title("Footer Blog")
                .child(S.documentTypeList("footerBlog").title("Footer Blog")),
            ])
        ),

      ...S.documentTypeListItems().filter(
        (item) =>
          ![
            "hero",
            "navbar",
            "services",
            "complianceSection",
            "faqSection",
            "techSection",
            "sponsers",
            "footer",
            "blog",
            "headerBlog",
            "footerBlog"
          ].includes(item.getId())
      ),
    ]);
