// import { PortableText } from "next-sanity";
// import { sanityFetch } from "../../../sanity/lib/sanityFetch";
// import Image from "next/image";
// import Link from "next/link";
// import { FaArrowLeftLong } from "react-icons/fa6";
// import components from "../../../components/Blog/Components";

// interface Blog {
//   title: string;
//   excerpt: string;
//   image?: string;
//   category?: string;
//   content?: any;
// }

// export default async function BlogDetailPage(props: {
//   params: { slug: string };
// }) {
//   const { slug } = await props.params;

//   let blog: Blog | null = null;

//   try {
//     blog = await sanityFetch({
//       query: `*[_type == "blog" && slug.current == $slug][0]{
//         title,
//         excerpt,
//         "image": image.asset->url,
//         category,
//         content
//       }`,
//       params: { slug },
//     });
//   } catch (error) {
//     console.error("Error fetching blog detail:", error);
//   }

//   if (!blog) return <p className="p-10 text-center">Blog not found.</p>;

//   return (
//     <article className="max-w-4xl mx-auto py-12 px-6 container relative">
//       <Link
//         href="/blog"
//         className="absolute text-xl top-0 flex items-center gap-1"
//       >
//         <FaArrowLeftLong />
//         Blog
//       </Link>

//       {blog.image && (
//         <div className="relative w-full h-[400px] mb-8">
//           <Image
//             src={blog.image}
//             alt={blog.title}
//             fill
//             className="object-cover rounded-xl shadow-md"
//             priority
//           />
//         </div>
//       )}

//       <div className="text-center mb-6">
//         {blog.category && (
//           <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded-full uppercase tracking-wide">
//             {blog.category}
//           </span>
//         )}
//         <h1 className="text-4xl font-bold mt-4 mb-4 text-gray-900">
//           {blog.title}
//         </h1>
//         <p className="text-gray-500">{blog.excerpt}</p>
//       </div>

//       <div className="prose prose-lg prose-blue mx-auto mt-10 leading-relaxed">
//         {blog.content && (
//           <PortableText value={blog.content} components={components} />
//         )}
//       </div>

//       <div className="mt-12 pt-6 border-t text-center">
//         <p className="text-sm text-gray-500">
//           Thanks for reading 💡 — Share this article if you found it useful!
//         </p>
//       </div>
//     </article>
//   );
// }
import { sanityFetch } from "../../../sanity/lib/sanityFetch";
import UniversalBlogRenderer from "../../../components/Blog/UniversalBlogRenderer";

interface Blog {
  title: string;
  slug: string;
  excerpt: string;
  image?: string;
  category: string;
  content?: any;
}

export default async function BlogDetailPage({ params }: any) {
  const { slug } = params as { slug: string };

  // Fetch the main blog with proper type
  const blog = await sanityFetch<Blog>({
    query: `*[_type == "blog" && slug.current == $slug][0]{
      title,
      excerpt,
      "image": image.asset->url,
      category,
      content
    }`,
    params: { slug },
  });

  if (!blog) {
    return <p className="p-10 text-center">Blog not found.</p>;
  }

  // Fetch header, footer, and related blogs in parallel
  const [headerBlog, footerBlog, relatedBlogs] = await Promise.all([
    sanityFetch({ query: '*[_type == "headerBlog"][0]' }),
    sanityFetch({ query: '*[_type == "footerBlog"][0]' }),
    sanityFetch<Blog[]>({
      query: `*[_type == "blog" && slug.current != $slug && category == $category] | order(publishedAt desc)[0...3]{
        title,
        "slug": slug.current,
        excerpt,
        "image": image.asset->url,
        category
      }`,
      params: { slug, category: blog.category },
    }),
  ]);

  const sectionsData = [
    headerBlog,
    { _type: "blogDetailSection", ...(blog as object), relatedBlogs },
    footerBlog,
  ];

  return <UniversalBlogRenderer sections={sectionsData} />;
}
