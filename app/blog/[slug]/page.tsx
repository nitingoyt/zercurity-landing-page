import { sanityFetch } from "../../../sanity/lib/sanityFetch";
import UniversalBlogRenderer from "../../../components/Blog/UniversalBlogRenderer";
import {
  BLOG_DETAIL_QUERY,
  FOOTER_BLOG_QUERY,
  HEADER_BLOG_QUERY,
  RELATED_BLOG_QUERY,
} from "../../../sanity/query/query";

interface Blog {
  title: string;
  slug: string;
  excerpt: string;
  image?: string;
  category: string;
  content?: any;
  publishedAt?: string;
}

export default async function BlogDetailPage({ params }: any) {
  const { slug } = (await params) as { slug: string };

  // Fetch the main blog with proper type
  const blog = await sanityFetch<Blog>({
    query: BLOG_DETAIL_QUERY,
    params: { slug },
  });

  if (!blog) {
    return <p className="p-10 text-center">Blog not found.</p>;
  }

  const [headerBlog, footerBlog, relatedBlogs] = await Promise.all([
    sanityFetch({ query: HEADER_BLOG_QUERY }),
    sanityFetch({ query: FOOTER_BLOG_QUERY }),
    sanityFetch<Blog[]>({
      query: RELATED_BLOG_QUERY,
      params: { slug, category: blog.category },
    }),
  ]);

  const sectionsData = [
    headerBlog,
    { _type: "blogDetailSection", ...(blog as object), relatedBlogs },
    footerBlog,
  ];

  return (
      <UniversalBlogRenderer sections={sectionsData} />
  );
}
