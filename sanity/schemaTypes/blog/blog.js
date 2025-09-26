export default {
  name: "blog",
  title: "Blog",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
    },
    {
      name: "excerpt",
      title: "Excerpt",
      type: "text",
    },
    {
      name: "image",
      title: "Featured Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Blockchain", value: "blockchain" },
          { title: "Technology", value: "technology" },
        ],
      },
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [
         { type: "block" },
        { type: "image" }, 
      ]
    },
    {
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
    },
  ],
};
