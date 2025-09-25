"use client";

import { JSX, useEffect } from "react";
import Lenis from "lenis";

// Local components
import { assets } from "../assets/assets";
import ComplianceSection from "../components/Home/ComplianceSection";
import FAQSection from "../components/Home/FaqSection";
import Footer from "../components/Home/Footer";
import Hero from "../components/Home/Hero";
import Navbar from "../components/Home/Navbar";
import Services from "../components/Home/Services";
import Sponsers from "../components/Home/Sponsers";
import TechSection from "../components/Home/TechSection";

// Optional: define types for assets if you want stricter typing
// interface Assets {
//   navbarData: Record<string, any>;
//   heroSection: Record<string, any>;
//   complianceSection: Record<string, any>;
//   faqSection: Record<string, any>;
//   technologySection: Record<string, any>;
//   footerSection: Record<string, any>;
// }

export default function Home(): JSX.Element {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time: number): void {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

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
