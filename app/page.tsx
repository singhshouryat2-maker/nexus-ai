import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";

// Below-the-fold sections are code-split so the hero paints first
const Features = dynamic(() => import("@/components/Features"));
const Stats = dynamic(() => import("@/components/Stats"));
const HowItWorks = dynamic(() => import("@/components/HowItWorks"));
const InteractiveDemo = dynamic(() => import("@/components/InteractiveDemo"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const CTA = dynamic(() => import("@/components/CTA"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <LogoMarquee />
        <div className="divider" />
        <Features />
        <Stats />
        <div className="divider" />
        <HowItWorks />
        <div className="divider" />
        <InteractiveDemo />
        <div className="divider" />
        <Pricing />
        <div className="divider" />
        <Testimonials />
        <div className="divider" />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
