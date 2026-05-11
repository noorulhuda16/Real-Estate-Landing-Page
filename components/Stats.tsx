"use client";
import { motion } from "framer-motion";

export default function Stats() {
  return (
    <section className="bg-[#F9F9F9] py-32 px-6 md:px-10 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Left: Branding & Numbers */}
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-serif">
              Trusted by <br /> <span className="text-neutral-400">100 Million</span> buyers
            </h2>
            <p className="text-neutral-500 max-w-md">
              Only we connect you directly to the person that knows the most about a property for sale.
            </p>
          </div>

          {/* Animated Growth Chart Concept */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
             <div className="flex justify-between items-end mb-6">
                <div>
                    <p className="text-[10px] uppercase tracking-widest text-neutral-400">Market Value Growth</p>
                    <p className="text-2xl font-serif">+24.8%</p>
                </div>
                <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                    <div className="w-2 h-2 rounded-full bg-neutral-200"></div>
                </div>
             </div>
             <svg viewBox="0 0 400 100" className="w-full h-24 overflow-visible">
                <motion.path
                  d="M0,80 C50,80 80,20 150,40 S250,90 320,30 S380,10 400,10"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
             </svg>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div>
              <p className="text-3xl font-serif">100M</p>
              <p className="text-[10px] uppercase text-neutral-400">Happy Buyers</p>
            </div>
            <div>
              <p className="text-3xl font-serif">40M</p>
              <p className="text-[10px] uppercase text-neutral-400">Client Reviews</p>
            </div>
            <div>
              <p className="text-3xl font-serif">4.6</p>
              <p className="text-[10px] uppercase text-neutral-400">Positive Rating</p>
            </div>
          </div>
        </div>

        {/* Right: Feature Cards */}
        <div className="flex flex-col gap-6">
          {[
            { title: "Explore great neighborhoods", desc: "Explore video tours, in-depth research, and articles on 20,000 neighborhoods.", icon: "🏘️" },
            { title: "Find highly rated best property", desc: "Find the very best schools with in-depth reviews and ratings from experts.", icon: "⭐" },
            { title: "Discover condo quality buildings", desc: "Explore luxury high-rises and sustainable architectural gems.", icon: "🏢" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ x: 10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 flex gap-6 items-start group transition-all hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-xl">
                {item.icon}
              </div>
              <div className="flex-1 space-y-2">
                <h4 className="font-bold text-lg">{item.title}</h4>
                <p className="text-sm text-neutral-500 font-light">{item.desc}</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-neutral-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}