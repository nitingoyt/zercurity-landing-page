// import { sanityFetch } from "../../../sanity/lib/sanityFetch";
// import UniversalBlogRenderer from "../../../components/Blog/UniversalBlogRenderer";

// export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
//   const { slug } = params;

//   const [headerBlog, footerBlog, blog] = await Promise.all([
//     sanityFetch({ query: '*[_type == "headerBlog"][0]' }),

//     sanityFetch({
//       query: `*[_type == "blog" && slug.current == $slug][0]{
//         title,
//         excerpt,
//         "image": image.asset->url,
//         category,
//         content
//       }`,
//       params: { slug },
//     }),

//     sanityFetch({ query: '*[_type == "footerBlog"][0]' }),
//   ]);

//   if (!blog) {
//     return <p className="p-10 text-center">Blog not found.</p>;
//   }

//   const sectionsData = [
//     headerBlog,
//     { _type: "blogDetailSection", ...blog }, // ✅ detail wrapped in section
//     footerBlog,
//   ];

//   return <UniversalBlogRenderer sections={sectionsData} />;
// }
