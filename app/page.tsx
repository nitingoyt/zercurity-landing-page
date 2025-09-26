import UniversalPageRenderer from "../components/Home/UniversalPageRenderer";
import LenisWrapper from "../components/LennisWrapper";
import { sanityFetch } from "../sanity/lib/sanityFetch";
import { sections, getQuerySelector } from "../sanity/query/query";

export default async function Home() {
  // fetch all sections dynamically
  const results = await Promise.all(
    sections.map((section) =>
      sanityFetch({ query: getQuerySelector(section) })
    )
  );


  const data = sections.reduce<Record<string, any>>((acc, section, idx) => {
    acc[section] = results[idx];
    return acc;
  }, {});


  const sectionsData = [
    data.navbar,
    data.hero,
    data.services,
    data.complianceSection,
    data.faqSection,
    data.techSection,
    data.sponsers,
    data.footer,
  ];

  return (
    <LenisWrapper>
      <UniversalPageRenderer sections={sectionsData} />
    </LenisWrapper>
  );
}
