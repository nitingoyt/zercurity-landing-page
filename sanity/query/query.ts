export const sections = [
  "navbar",
  "hero",
  "services",
  "complianceSection",
  "faqSection",
  "techSection",
  "sponsers",
  "footer",
  "headerBlog",
  "footerBlog",
] as const;


export const getQuerySelector = (section: string) =>
  `*[_type == "${section}"][0]`;
