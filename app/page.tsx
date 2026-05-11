"use client";
import { useScroll } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import About from "@/components/About";
import Services from "@/components/Services";
import Showcase from "@/components/Showcase";
import Testimonials from "@/components/Testimonials";
import LogoMarquee from "@/components/LogoMarquee";
import Excellence from "@/components/Excellence";
import Stats from "@/components/Stats";
import MegaFooter from "@/components/MegaFooter";
import AccordionGrid from "@/components/AccordianGrid";

export default function Home() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main ref={containerRef} className="relative bg-[#F5F5F5] min-h-[500vh]">
      <Navbar />

      <Hero scrollYProgress={scrollYProgress} />

      <Philosophy />

      {/* NEW CONTENT STACK */}
      <section className="relative z-40">
  <Excellence />      
  <Services />    {/* Add it here */}
  <Stats />          
  <Showcase />       
  <AccordionGrid />    {/* Add it here */}
  <Testimonials />
  <MegaFooter />
      </section>
    </main>
  );
}