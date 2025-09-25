import BlogCard from "../components/Blog/BlogCard";
import UniversalPageRenderer from "../components/Home/UniversalPageRenderer";
import LenisWrapper from "../components/LennisWrapper";
import { sanityFetch } from "../sanity/lib/sanityFetch";
import BlogDetailPage from "./blog/[slug]/page";

// Server Component
export default async function Home() {
  // Fetch all sections from Sanity
  const [
    navbar,
    hero,
    services,
    compliance,
    faq,
    techSection,
    sponsers,
    footer,
  ] = await Promise.all([
    sanityFetch({ query: '*[_type == "navbar"][0]' }),
    sanityFetch({ query: '*[_type == "hero"][0]' }),
    sanityFetch({ query: '*[_type == "services"][0]' }),
    sanityFetch({ query: '*[_type == "complianceSection"][0]' }),
    sanityFetch({ query: '*[_type == "faqSection"][0]' }),
    sanityFetch({ query: '*[_type == "techSection"][0]' }),
    sanityFetch({ query: '*[_type == "sponsers"][0]' }),
    sanityFetch({ query: '*[_type == "footer"][0]' }),
  ]);

  const sectionsData = [
    navbar,
    hero,
    services,
    compliance,
    faq,
    techSection,
    sponsers,
    footer,
    BlogCard,
    BlogDetailPage,
  ];

  // Wrap the renderer in a Lenis wrapper if smooth scroll is needed
  return (
    <LenisWrapper>
      <UniversalPageRenderer sections={sectionsData} />
    </LenisWrapper>
  );
}
