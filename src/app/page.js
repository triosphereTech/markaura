'use client'
import Hero from "@/components/home/hero";
import Services from "@/components/home/Services";
import CaseStudies from "@/components/home/CaseStudies";
import WhyUs from "@/components/home/Whyus";
import OurProcess from "@/components/home/Ouroprocess";
import CTASection from "@/components/home/Ctasection";
import FAQSection from "@/components/FAQSection";

export default function Page() {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", margin: 0, padding: 0 }}>
     
      <Hero />
      <Services />
      <CaseStudies />
      <WhyUs />
      <OurProcess />
      <FAQSection/>
      <CTASection />
    </div>
  );
}