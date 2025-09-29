import { sanityFetch } from "../../sanity/lib/sanityFetch";
import UniversalBlogRenderer from "../../components/Blog/UniversalBlogRenderer";

export default async function BlogPage() {
  const [headerBlog, blogs, footerBlog] = await Promise.all([
    sanityFetch({ query: '*[_type == "headerBlog"][0]' }),

  
    sanityFetch({
      query: `*[_type == "blog"] | order(publishedAt desc){
        title,
        "slug": slug.current,
        excerpt,
        "image": image.asset->url,
        category,
        publishedAt,
      }`,
    }),
    
    sanityFetch({ query: '*[_type == "footerBlog"][0]' }),
  ]);

  const sectionsData = [
    headerBlog,
    { _type: "blogListSection", blogs },
    footerBlog,
  ];

  return <UniversalBlogRenderer sections={sectionsData} />;
}
