"use client";

import { useEffect, useState } from "react";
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

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data: Blog[] = await sanityFetch({
          query: `*[_type == "blog"] | order(publishedAt desc){
            title,
            "slug": slug.current,
            excerpt,
            "image": image.asset->url,
            category
          }`,
        });
        setBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <section className="blog-page py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Our Blogs</h1>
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
          <span className="relative text-xl align-middle">HOME</span>
        </Link>
      </div>
    </section>
  );
}
