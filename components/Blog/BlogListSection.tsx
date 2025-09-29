"use client";

import React, { useState } from "react";
import BlogCard from "./BlogCard";
import ReactPaginate from "react-paginate";

interface Blog {
  slug: string;
  title: string;
  excerpt: string;
  image?: string;
  category?: string;
  publishedAt?: string;
}

interface BlogListSectionProps {
  blogs: Blog[];
  cardsPerPage?: number;
}

export default function BlogListSection({ blogs, cardsPerPage = 8 }: BlogListSectionProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const pageCount = Math.ceil(blogs.length / cardsPerPage);

  const offset = currentPage * cardsPerPage;
  const currentBlogs = blogs.slice(offset, offset + cardsPerPage);

  const handlePageClick = (selectedItem: { selected: number }) => {
    setCurrentPage(selectedItem.selected);
  };

  return (
    <section className="blog-page py-10 px-6 mt-[40px]">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {currentBlogs.map((blog) => (
            <BlogCard key={blog.slug} {...blog} />
          ))}
        </div>

        {/* Pagination */}
        {pageCount > 1 && (
          <div className="flex justify-center mt-8">
            <ReactPaginate
              previousLabel={"Prev"}
              nextLabel={"Next"}
              breakLabel={"..."}
              pageCount={pageCount}
              marginPagesDisplayed={1}
              pageRangeDisplayed={3}
              onPageChange={handlePageClick}
              containerClassName="flex items-center gap-2"
              pageClassName="px-4 py-2 border rounded cursor-pointer hover:bg-gradient-to-b from-[#000F6A] to-[#0056BA] hover:text-white"
              previousClassName="px-4 py-2 border rounded cursor-pointer hover:bg-gradient-to-b from-[#000F6A] to-[#0056BA] hover:text-white"
              nextClassName="px-4 py-2 border rounded cursor-pointer hover:bg-gradient-to-b from-[#000F6A] to-[#0056BA] hover:text-white"
              breakClassName="px-4 py-2 border rounded cursor-default"
              activeClassName="bg-gradient-to-b from-[#000F6A] to-[#0056BA] text-white border-[#000F6A]"
              disabledClassName="opacity-50 cursor-not-allowed"
            />
          </div>
        )}
      </div>
    </section>
  );
}
