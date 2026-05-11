"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    quote: "Aetheria transformed our vision into a living masterpiece. The attention to light and space is unparalleled.",
    author: "Julian V.",
    role: "Private Collector"
  },
  {
    quote: "The most seamless experience in high-end development I have ever encountered. Truly world-class.",
    author: "Elena R.",
    role: "Entrepreneur"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-white text-black py-40 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32">
            <span className="text-[10px] uppercase tracking-[0.5em] text-neutral-500 mb-4 block">Client Voice</span>
            <h2 className="text-5xl md:text-7xl font-serif italic">Testimonials</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div className="space-y-8 border-l border-white/10 pl-12">
                <p className="text-3xl font-serif italic leading-snug">"Aetheria didn't just build a house; they crafted a sanctuary that responds to the light of the Mediterranean."</p>
                <div>
                    <p className="text-sm font-bold tracking-widest uppercase">Marco Valenti</p>
                    <p className="text-[10px] text-neutral-500 tracking-widest uppercase">Azure Heights Owner</p>
                </div>
            </div>
            <div className="space-y-8 border-l border-white/10 pl-12">
                <p className="text-3xl font-serif italic leading-snug">"The level of detail in the Obsidian Wing is something I have only seen in high-end watchmaking. Precision luxury."</p>
                <div>
                    <p className="text-sm font-bold tracking-widest uppercase">Sarah Jenkins</p>
                    <p className="text-[10px] text-neutral-500 tracking-widest uppercase">Global Tech CEO</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}