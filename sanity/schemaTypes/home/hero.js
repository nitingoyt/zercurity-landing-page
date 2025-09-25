export default {
  name: "hero",
  title: "Hero Section",
  type: "document",
  fields: [
    {
      name: "bg",
      title: "Top Background Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "bg2",
      title: "Bottom Background Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "description",
      title: "Description",
      type: "text",
    },
    {
      name: "buttons",
      title: "Buttons",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "text", title: "Button Text", type: "string" },
            { name: "link", title: "Button Link", type: "url" }, // optional
          ],
          preview: {
            select: { title: "text" },
          },
        },
      ],
    },
    {
      name: "banner",
      title: "Right Banner Image",
      type: "image",
      options: { hotspot: true },
    },
  ],
};
