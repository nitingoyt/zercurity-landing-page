/* eslint-disable import/no-anonymous-default-export */
export default {
  name: "footer",
  title: "Footer",
  type: "document",

  fields: [
    {
      name: "icon",
      title: "Top Icon",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "icon2",
      title: "Input Icon",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "bg",
      title: "Background Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "placeholder",
      title: "Email Input Placeholder",
      type: "string",
    },
    {
      name: "buttonText",
      title: "Bitton Text",
      type: "string",
    },
    {
      name: "socialIcons",
      title: "Social Icons",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "src",
              title: "Icon Image",
              type: "image",
              options: { hotspot: true },
            },
            { name: "alt", title: "Alt Text", type: "string" },
            { name: "link", title: "Link", type: "url" },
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
    {
      name: "copyright",
      title: "Copyright Text",
      type: "string",
    },
    {
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
    },
  ],
};
