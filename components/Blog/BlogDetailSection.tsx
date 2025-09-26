"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowLeftLong } from "react-icons/fa6";

interface BlogDetailProps {
  title: string;
  excerpt: string;
  image?: string;
  category?: string;
  content?: string;
}

export default function BlogDetailSection({
  title,
  excerpt,
  image,
  category,
  content,
}: BlogDetailProps) {
  return (
    <article className="max-w-4xl mx-auto py-12 px-6 container relative">
      {/* <Link href="/blog" className="absolute text-xl top-0 flex items-center gap-1">
        <FaArrowLeftLong />
        Blog
      </Link> */}

      {image && (
        <div className="relative w-full h-[400px] mb-8">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover rounded-xl shadow-md"
            priority
          />
        </div>
      )}

      <div className="text-center mb-6">
        {category && (
          <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded-full uppercase tracking-wide">
            {category}
          </span>
        )}
        <h1 className="text-4xl font-bold mt-4 mb-4 text-gray-900">{title}</h1>
        <p className="text-gray-500">{excerpt}</p>
      </div>

      <div className="prose prose-lg prose-blue mx-auto mt-10 leading-relaxed">
        {content && <p className="mb-4 text-gray-700">{content}</p>}
      </div>

      <div className="mt-12 pt-6 border-t text-center">
        <p className="text-sm text-gray-500">
          Thanks for reading 💡 — Share this article if you found it useful!
        </p>
      </div>
    </article>
  );
}
