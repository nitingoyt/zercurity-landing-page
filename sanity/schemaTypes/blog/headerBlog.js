export default {
  name: "headerBlog",
  title: "Header Blog",
  type: "document",
  fields: [
    {
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "navLinks",
      title: "Navigation Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "string" },
            { name: "href", title: "Link", type: "string" }, // could also use type "url" if external
          ],
          preview: {
            select: { title: "label" },
          },
        },
      ],
    },
    {
      name: "authLinks",
      title: "Auth Buttons",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Button Label", type: "string" },
            { name: "href", title: "Button Link", type: "string" },
          ],
          preview: {
            select: { title: "label" },
          },
        },
      ],
    },
  ],
};
