import BlogCard from "./BlogCard";

interface BlogListSectionProps {
  blogs: {
    slug: string;
    title: string;
    excerpt: string;
    image?: string;
    category?: string;
  }[];
}

export default function BlogListSection({ blogs }: BlogListSectionProps) {
  return (
    <section className="blog-page py-10 px-6 mt-[40px]">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs?.map((blog) => (
            <BlogCard key={blog.slug} {...blog} />
          ))}
        </div>
      </div>
    </section>
  );
}
