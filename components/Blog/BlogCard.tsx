import Image from "next/image";
import Link from "next/link";
import React from "react";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ slug, title, excerpt, image }) => {
  return (
    <div className="blog__card rounded-xl overflow-hidden shadow-md hover:shadow-md hover:scale-105 transition container">
      {/* Image */}
      {image && (
        <div className="blog__card--image">
          <Image
            src={image}
            alt={title}
            width={400}
            height={220}
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {title && (
          <h3 className="blog__card--title text-lg font-semibold">{title}</h3>
        )}

        {excerpt && (
          <p className="blog__card--excerpt text-sm text-gray-600 mt-2">
            {excerpt}
          </p>
        )}

        <Link href={`/blog/${slug}`}>
          <button className="mt-4 text-sm text-blue-600 font-medium hover:underline cursor-pointer">
            Read More
          </button>
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
