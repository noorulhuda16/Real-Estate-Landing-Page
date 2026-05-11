
"use client";
import { motion } from "framer-motion";

const partners = ["ARCH-DIGEST", "RIBA", "LEED-GOLD", "DEZEEN", "VOGUE-LIVING"];

export default function LogoMarquee() {
  return (
    <div className="bg-white py-20 border-y border-black/5 overflow-hidden">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        className="flex whitespace-nowrap gap-20"
      >
        {[...partners, ...partners].map((logo, i) => (
          <span key={i} className="text-3xl font-serif tracking-tighter opacity-20 grayscale">
            {logo}
          </span>
        ))}
      </motion.div>
    </div>
  );
}