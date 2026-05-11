"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-white py-32 px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative aspect-[4/5] overflow-hidden rounded-sm"
        >
          <img 
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f" 
            alt="Architectural Detail" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="space-y-8">
          <span className="text-[10px] uppercase tracking-[0.5em] text-neutral-400 font-bold">Our Legacy</span>
          <h2 className="text-5xl md:text-7xl font-serif italic leading-tight">
            Defining the <br /> New Standard.
          </h2>
          <p className="text-lg text-neutral-500 leading-relaxed font-light">
            Founded on the principle that architecture should be an extension of the soul, Aetheria has spent two decades curating a portfolio of residences that defy convention. We don't just build homes; we curate experiences that linger in the intersection of nature and design.
          </p>
          <div className="pt-6">
            <button className="border-b border-black pb-2 text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity">
              Explore our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}