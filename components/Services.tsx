"use client";
import { motion } from "framer-motion";
import { PencilRuler, Building2, Landmark, Compass } from "lucide-react";

const services = [
  {
    title: "Architectural Design",
    desc: "Crafting sustainable and innovative structures that redefine modern living.",
    icon: <Building2 size={24} strokeWidth={1.5} />,
  },
  {
    title: "Interior Architecture",
    desc: "Seamless integration of light, material, and space for intimate environments.",
    icon: <PencilRuler size={24} strokeWidth={1.5} />,
  },
  {
    title: "Urban Planning",
    desc: "Designing masterplans that harmonize community needs with environmental care.",
    icon: <Landmark size={24} strokeWidth={1.5} />,
  },
  {
    title: "Project Management",
    desc: "End-to-end oversight ensuring precision from blueprint to final construction.",
    icon: <Compass size={24} strokeWidth={1.5} />,
  },
];

export default function ServiceGrid() {
  return (
    <section className="bg-white py-32 px-6 md:px-10 border-y border-neutral-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.5em] text-neutral-400 mb-4 block">
              Our Capabilities
            </span>
            <h2 className="text-4xl md:text-6xl font-serif italic">
              Comprehensive Studio Services
            </h2>
          </div>
          <p className="text-neutral-500 text-sm max-w-xs leading-relaxed">
            We provide a full spectrum of design solutions tailored to high-end residential and commercial ventures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-neutral-100">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ backgroundColor: "rgba(245, 245, 245, 0.5)" }}
              className="p-10 border-r border-b border-neutral-100 group transition-colors duration-500"
            >
              <div className="mb-8 text-neutral-400 group-hover:text-black transition-colors duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium mb-4 tracking-tight">
                {service.title}
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed font-light">
                {service.desc}
              </p>
              <div className="mt-8 overflow-hidden h-[1px] w-0 bg-black group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}