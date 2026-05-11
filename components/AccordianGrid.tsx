"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "What makes Aetheria different?", a: "Every project begins with people. We combine precision engineering with artistic intuition to create buildings that feel as good as they look." },
  { q: "Why minimalism?", a: "Minimalism isn't about absence; it's about the perfect presence of essential elements." },
  { q: "How do we choose materials?", a: "We source local stone and sustainable timber that ages gracefully with the landscape." },
  { q: "What's our design philosophy?", a: "To create timeless sanctuaries that offer peace in a chaotic world." }
];

export default function AccordionGrid() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section className="bg-black text-white py-40 px-6 md:px-20">
      <div className="max-w-7xl mx-auto mb-20">
        <h2 className="text-4xl md:text-6xl font-serif text-center leading-tight">
          We believe <span className="text-neutral-500 italic">great architecture</span> starts with asking the right questions.
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="flex flex-col items-center">
            <div className="rounded-[60px] overflow-hidden aspect-[4/5] w-full bg-neutral-900 border border-white/10">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c" className="w-full h-full object-cover" alt="Modern Office" />
            </div>
            <p className="mt-8 text-[10px] uppercase tracking-[0.5em] text-neutral-500">Aetheria Architecture — Modern Office Building</p>
        </div>

        <div className="flex flex-col justify-center">
          {faqs.map((item, i) => (
            <div key={i} className="border-b border-white/10">
              <button 
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full py-8 flex justify-between items-center text-left hover:text-neutral-400 transition-colors"
              >
                <span className="text-xl md:text-2xl font-serif">{item.q}</span>
                <span className="text-2xl">{expanded === i ? "−" : "+"}</span>
              </button>
              <AnimatePresence>
                {expanded === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-neutral-400 font-light leading-relaxed max-w-md">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}