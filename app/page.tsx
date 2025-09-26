import UniversalPageRenderer from "../components/Home/UniversalPageRenderer";
import LenisWrapper from "../components/LennisWrapper";
import { sanityFetch } from "../sanity/lib/sanityFetch";
import { sections, getQuerySelector } from "../sanity/query/query";

export default async function Home() {
  const sectionsData = await Promise.all(
    sections.map((section) => sanityFetch({ query: getQuerySelector(section) }))
  );

  return (
    <LenisWrapper>
      <UniversalPageRenderer sections={sectionsData} />
    </LenisWrapper>
  );
}
