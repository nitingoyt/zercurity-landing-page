export default {
  name: "faqSection",
  title: "FAQ Section",
  type: "document",
  fields: [
    {
      name: "faq_icon",
      title: "Top Icon",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "heading",
      title: "Heading",
      type: "string",
    },
    {
      name: "subheading",
      title: "Subheading",
      type: "text",
    },
    {
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "icon",
              title: "FAQ Icon",
              type: "image",
              options: { hotspot: true },
            },
            {
              name: "question",
              title: "Question",
              type: "string",
            },
            {
              name: "answer",
              title: "Answer",
              type: "text",
            },
          ],
          preview: {
            select: {
              title: "question",
              media: "icon",
            },
          },
        },
      ],
    },
    {
      name: "button",
      title: "Button",
      type: "object",
      fields: [
        {
          name: "text",
          title: "Button Text",
          type: "string",
        },
        {
          name: "link",
          title: "Button Link",
          type: "url",
        },
      ],
    },
  ],
};
