import { assets } from "@/assets/assets";
import ComplianceSection from "@/components/ComplianceSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Sponsers from "@/components/Sponsers";
import TechSection from "@/components/TechSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar {...assets.navbarData} />
      <Hero {...assets.heroSection} />
      <Services {...assets} />
      <ComplianceSection {...assets.complianceSection} />
      <FAQSection {...assets.faqSection} />
      <TechSection {...assets.technologySection} />
      <Sponsers {...assets} />
      <Footer {...assets.footerSection} />
    </>
  );
}
