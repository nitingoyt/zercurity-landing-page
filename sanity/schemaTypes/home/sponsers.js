export default {
  name: "sponsers",
  title: "Sponsers Section",
  type: "document",
  fields: [
    {
      name: "sponsers",
      title: "Sponsers Logos",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "src",
              title: "Logo Image",
              type: "image",
              options: { hotspot: true },
            },
            {
              name: "alt",
              title: "Alt Text",
              type: "string",
            },
          ],
          preview: {
            select: {
              title: "alt",
              media: "src",
            },
          },
        },
      ],
    },
  ],
};
