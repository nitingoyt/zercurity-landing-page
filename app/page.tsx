import UniversalPageRenderer from "../components/Home/UniversalPageRenderer";
import LenisWrapper from "../components/LennisWrapper";
import { sanityFetch } from "../sanity/lib/sanityFetch";


export default async function Home() {

  const [
    navbar,
    hero,
    services,
    compliance,
    faq,
    techSection,
    sponsers,
    footer,
    headerBlog,
    footerBlog,
    
  ] = await Promise.all([
    sanityFetch({ query: '*[_type == "navbar"][0]' }),
    sanityFetch({ query: '*[_type == "hero"][0]' }),
    sanityFetch({ query: '*[_type == "services"][0]' }),
    sanityFetch({ query: '*[_type == "complianceSection"][0]' }),
    sanityFetch({ query: '*[_type == "faqSection"][0]' }),
    sanityFetch({ query: '*[_type == "techSection"][0]' }),
    sanityFetch({ query: '*[_type == "sponsers"][0]' }),
    sanityFetch({ query: '*[_type == "footer"][0]' }),
    sanityFetch({ query: '*[_type == "headerBlog"][0]' }),
    sanityFetch({ query: '*[_type == "footerBlog"][0]' }),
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
    // headerBlog,
    // footerBlog,
  ];

  
  return (
    <LenisWrapper>
      <UniversalPageRenderer sections={sectionsData} />
    </LenisWrapper>
  );
}
