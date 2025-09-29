import Image from "next/image";
import Link from "next/link";
import React from "react";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image?: string;
  publishedAt?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  slug,
  title,
  excerpt,
  image,
  publishedAt,
}) => {
  return (
    <div className="blog__card rounded-xl overflow-hidden shadow-md hover:shadow-lg hover:scale-105 transition cursor-pointer flex flex-col h-full">
      <Link href={`/blog/${slug}`} className="flex flex-col h-full">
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
        <div className="p-4 flex flex-col flex-1">
          {title && (
            <h3 className="blog__card--title text-lg font-semibold">{title}</h3>
          )}

          {excerpt && (
            <p className="blog__card--excerpt text-sm text-gray-600 pt-4 pb-4">
              {excerpt}
            </p>
          )}

          <div className="mt-auto flex justify-between">
            <span className="text-[15px] text-blue-600 font-medium hover:underline cursor-pointer">
              Read More
            </span>
            <p className="text-gray-400 text-sm ">
              Posted on: {new Date(publishedAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BlogCard;
