import { sanityFetch } from "../../sanity/lib/sanityFetch";
import BlogCard from "../../components/Blog/BlogCard";
import Link from "next/link";
import { FaArrowLeftLong } from "react-icons/fa6";

interface Blog {
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category?: string;
}


export default async function BlogPage() {
  let blogs: Blog[] = [];

  try {
    blogs = await sanityFetch({
      query: `*[_type == "blog"] | order(publishedAt desc){
        title,
        "slug": slug.current,
        excerpt,
        "image": image.asset->url,
        category
      }`,
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
  }

  return (
    <section className="blog-page py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="flex text-3xl font-bold mb-8 justify-center">Our Blogs</h1>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs?.map((blog) => (
            <BlogCard key={blog.slug} {...blog} />
          ))}
        </div>
        <Link
          href="/"
          className="absolute text-xl top-0 cursor-pointer flex justify-center gap-1"
        >
          <FaArrowLeftLong className="relative text-xl self-center" />
          <span className="relative text-lg font-bold align-middle">HOME</span>
        </Link>
      </div>
    </section>
  );
}
