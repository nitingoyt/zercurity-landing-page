"use client";

import React from "react";
import { urlFor } from "../../sanity/lib/image";
import HeaderBlog from "./HeaderBlog";
import FooterBlog from "./FooterBlog";
import BlogListSection from "./BlogListSection";
import BlogDetailSection from "./BlogDetailSection";

const BLOG_SECTION_COMPONENTS: Record<string, React.FC<any>> = {
  HeaderBlog,
  FooterBlog,
  BlogListSection,
  BlogDetailSection,
};

export default function UniversalBlogRenderer({
  sections = [],
  fallbackAssets = {},
}) {
  if (!sections.length) return null;
  

  return (
    <>
      {sections.map((section, idx) => {
        const typeKey = section?._type
          ? section._type.charAt(0).toUpperCase() + section._type.slice(1)
          : null;

        const Component = typeKey ? BLOG_SECTION_COMPONENTS[typeKey] : null;

        const fallbackData = typeKey ? fallbackAssets[typeKey] || {} : {};
        const sectionData = section || fallbackData;

        Object.keys(sectionData).forEach((key) => {
          if (sectionData[key]?.asset)
            sectionData[key] = urlFor(sectionData[key]).url();
          if (Array.isArray(sectionData[key])) {
            sectionData[key] = sectionData[key].map((item) => {
              if (item?.icon?.asset) item.icon = urlFor(item.icon).url();
              if (item?.src?.asset) item.src = urlFor(item.src).url();
              return item;
            });
          }
        });

        return Component ? (
          <Component key={section._id || idx} {...sectionData} />
        ) : null;
      })}
    </>
  );
}
