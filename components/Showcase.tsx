"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "The Glass Pavilion",
    location: "Zurich, Switzerland",
    category: "Residential",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    featured: true,
  },
  {
    id: 2,
    title: "Azure Heights",
    location: "Capri, Italy",
    category: "Hospitality",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
    featured: false,
  },
  {
    id: 3,
    title: "Obsidian Wing",
    location: "Bergen, Norway",
    category: "Cultural",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
    featured: false,
  },
  {
    id: 4,
    title: "The Dune House",
    location: "Dubai, UAE",
    category: "Residential",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    featured: false, // Now paired with the new card below
  },
  {
    id: 5, // NEW CARD: Placed next to Dune House
    title: "The Monolith Studio",
    location: "Skardu, Pakistan",
    category: "Creative Space",
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
    featured: false,
  },
  {
    id: 6,
    title: "Ethereal Mono",
    location: "Kyoto, Japan",
    category: "Minimalist",
    img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e",
    featured: true,
  },
  {
    id: 7,
    title: "Vertical Forest",
    location: "Milan, Italy",
    category: "Sustainable",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00",
    featured: false,
  },
];

export default function Showcase() {
  return (
    <section className="bg-white py-40 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.6em] text-neutral-400 mb-4 block">
              Portfolio
            </span>
            <h2 className="text-5xl md:text-8xl font-serif italic tracking-tighter">
              Selected <br /> Works
            </h2>
          </div>
          <p className="text-neutral-500 max-w-xs text-sm leading-relaxed border-l border-neutral-200 pl-8">
            A curated collection of structures that challenge the boundaries between nature and the built environment.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group cursor-pointer ${
                project.featured ? "md:col-span-8" : "md:col-span-4"
              }`}
            >
              <div className="relative overflow-hidden aspect-[16/10] md:aspect-auto md:h-[600px] mb-8 bg-neutral-50">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-0 group-hover:grayscale transition-all duration-1000"
                />
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <ArrowUpRight size={20} className="text-black" />
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl md:text-3xl font-serif mb-2">{project.title}</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-400">
                      {project.location}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-neutral-200"></span>
                    <span className="text-[10px] uppercase tracking-widest text-neutral-400">
                      {project.category}
                    </span>
                  </div>
                </div>
                <span className="text-neutral-200 font-serif italic text-xl">
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-40 flex justify-center">
          <button className="group flex items-center gap-8 text-[10px] uppercase tracking-[0.4em] font-bold">
            <span>Explore Full Archive</span>
            <div className="w-12 h-[1px] bg-black group-hover:w-24 transition-all duration-500"></div>
          </button>
        </div>
      </div>
    </section>
  );
}