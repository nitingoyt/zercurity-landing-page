import { sanityFetch } from "../../sanity/lib/sanityFetch";
import UniversalBlogRenderer from "../../components/Blog/UniversalBlogRenderer";
import {
  BLOG_LIST_QUERY,
  FOOTER_BLOG_QUERY,
  HEADER_BLOG_QUERY,
} from "../../sanity/query/query";

export default async function BlogPage() {
  const [headerBlog, blogs, footerBlog] = await Promise.all([
    sanityFetch({ query: HEADER_BLOG_QUERY }),
    sanityFetch({ query: BLOG_LIST_QUERY }),
    sanityFetch({ query: FOOTER_BLOG_QUERY }),
  ]);

  const sectionsData = [
    headerBlog,
    { _type: "blogListSection", blogs },
    footerBlog,
  ];

  return (
      <UniversalBlogRenderer sections={sectionsData} />
  );
}
