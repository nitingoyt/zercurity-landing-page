// sanity/schemas/complianceSection.js
export default {
  name: "complianceSection",
  title: "Compliance Section",
  type: "document",
  fields: [
    {
      name: "icon",
      title: "Top Icon",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "checkicon",
      title: "Check Icon",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "points",
      title: "Points",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "bottomNote1",
      title: "Bottom Note 1",
      type: "string",
    },
    {
      name: "bottomNote2",
      title: "Bottom Note 2",
      type: "string",
    },
    {
      name: "bottomLink",
      title: "Bottom Link",
      type: "object",
      fields: [
        { name: "text", title: "Text", type: "string" },
        { name: "href", title: "Href", type: "url" },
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
