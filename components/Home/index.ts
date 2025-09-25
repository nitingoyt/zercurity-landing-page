import Hero from "./Hero";
import Services from "./Services";
import ComplianceSection from "./ComplianceSection";
import FAQSection from "./FaqSection";
import TechSection from "./TechSection";
import Sponsers from "./Sponsers";
import FooterSection from "./Footer";
import NavbarSection from "./Navbar";

export const SECTION_COMPONENTS: Record<string, React.ElementType> = {
  hero: Hero,
  services: Services,
  complianceSection: ComplianceSection,
  faqSection: FAQSection,
  techSection: TechSection,
  sponsers: Sponsers,
  footerSection: FooterSection,
  navbarSection: NavbarSection,
};
