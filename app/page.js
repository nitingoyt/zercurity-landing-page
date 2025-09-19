"use client";

import { assets } from "@/assets/assets";
import ComplianceSection from "@/components/ComplianceSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Sponsers from "@/components/Sponsers";
import TechSection from "@/components/TechSection";
// import Aos from "aos";
// import 'aos/dist/aos.css'  
import { useEffect } from "react";
import Lenis from "lenis";

export default function Home() {
  // useEffect(() => {
  //   Aos.init();
  // }, []);  
  
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    function raf(time) {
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
