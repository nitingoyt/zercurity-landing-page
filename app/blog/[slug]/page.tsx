"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { sanityFetch } from "../../../sanity/lib/sanityFetch";
import Image from "next/image";
import Link from "next/link";
import { FaArrowLeftLong } from "react-icons/fa6";

interface Blog {
  title: string;
  excerpt: string;
  image?: string;
  category?: string;
  content?: string;
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      if (!slug) return;

      try {
        const data: Blog = await sanityFetch({
          query: `*[_type == "blog" && slug.current == $slug][0]{
            title,
            excerpt,
            "image": image.asset->url,
            category,
            content
          }`,
          params: { slug },
        });
        setBlog(data);
      } catch (error) {
        console.error("Error fetching blog detail:", error);
      }
    };

    fetchBlog();
  }, [slug]);

  if (!blog) return <p className="p-10 text-center">Loading...</p>;

  return (
    <article className="max-w-4xl mx-auto py-12 px-6 container relative">
      <Link
        href="/blog"
        className="absolute text-xl top-0 flex items-center gap-1"
      >
        <FaArrowLeftLong />
        Blog
      </Link>

      {blog.image && (
        <div className="relative w-full h-[400px] mb-8">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover rounded-xl shadow-md"
            priority
          />
        </div>
      )}

      <div className="text-center mb-6">
        {blog.category && (
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded-full uppercase tracking-wide">
            {blog.category}
          </span>
        )}
        <h1 className="text-4xl font-bold mt-4 mb-4 text-gray-900">
          {blog.title}
        </h1>
        <p className="text-gray-500">{blog.excerpt}</p>
      </div>

      <div className="prose prose-lg prose-blue mx-auto mt-10 leading-relaxed">
        {blog.content && <p className="mb-4 text-gray-700">{blog.content}</p>}
      </div>

      <div className="mt-12 pt-6 border-t text-center">
        <p className="text-sm text-gray-500">
          Thanks for reading 💡 — Share this article if you found it useful!
        </p>
      </div>
    </article>
  );
}
