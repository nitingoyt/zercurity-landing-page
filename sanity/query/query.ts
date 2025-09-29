// query.ts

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

export const BLOG_LIST_QUERY = `*[_type == "blog"] | order(publishedAt desc){
        title,
        "slug": slug.current,
        excerpt,
        "image": image.asset->url,
        category,
        publishedAt,
      }`;

export const RELATED_BLOG_QUERY = `*[_type == "blog" && slug.current != $slug && category == $category] | order(publishedAt desc)[0...3]{
        title,
        "slug": slug.current,
        excerpt,
        "image": image.asset->url,
        category,
        publishedAt
      }`;

export const BLOG_DETAIL_QUERY = `*[_type == "blog" && slug.current == $slug][0]{
      title,
      excerpt,
      "image": image.asset->url,
      category,
      content,
      publishedAt
    }`;

export const HEADER_BLOG_QUERY = `*[_type == "headerBlog"][0]`;
export const FOOTER_BLOG_QUERY = `*[_type == "footerBlog"][0]`;