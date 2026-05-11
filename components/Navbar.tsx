"use client";
import { useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isOpen, setIsOpen] = useState(false);

  // 1. Overall Background: Transparent -> Silk Grey Glass
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(26, 26, 26, 0)", "rgba(230, 230, 230, 0.8)"]
  );

  // 2. Logo Box: White -> Black
  const logoBoxBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 1)", "rgba(0, 0, 0, 1)"]
  );

  // 3. Logo Letter "A": Black -> White
  const logoLetterColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 0, 0, 1)", "rgba(255, 255, 255, 1)"]
  );

  // 4. General Text/Icons: White -> Black
  const mainTextColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 1)", "rgba(0, 0, 0, 1)"]
  );

  const navLinks = ["Projects", "Philosophy", "Studio", "Contact"];

  return (
    <>
      <motion.nav
        style={{ backgroundColor }}
        className="fixed top-0 left-0 right-0 z-[100] px-6 py-4 backdrop-blur-xl border-b border-transparent transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* LOGO GROUP */}
          <div className="flex items-center gap-2">
            <motion.div 
              style={{ backgroundColor: logoBoxBg }}
              className="w-8 h-8 flex items-center justify-center rounded-sm transition-colors duration-300"
            >
              <motion.span 
                style={{ color: logoLetterColor }}
                className="font-serif text-xl"
              >
                A
              </motion.span>
            </motion.div>
            <motion.span 
              style={{ color: mainTextColor }}
              className="font-serif text-xl tracking-tighter"
            >
              Ae.
            </motion.span>
          </div>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((item) => (
              <motion.a
                key={item}
                style={{ color: mainTextColor }}
                href={`#${item.toLowerCase()}`}
                className="text-[10px] uppercase tracking-[0.3em] hover:opacity-50 transition-opacity"
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* ACTION BUTTONS & HAMBURGER */}
          <div className="flex items-center gap-6">
            <motion.button 
              style={{ color: mainTextColor, borderColor: mainTextColor }}
              className="hidden md:block text-[10px] uppercase tracking-widest font-bold border-b pb-1"
            >
              Inquiry
            </motion.button>
            
            <motion.button 
              style={{ color: mainTextColor }}
              onClick={() => setIsOpen(true)}
              className="md:hidden p-2"
            >
              <Menu size={24} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[110] bg-black text-white flex flex-col p-10"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsOpen(false)} className="p-2">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={`#${link.toLowerCase()}`}
                  className="text-5xl font-serif italic hover:pl-4 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-left text-[10px] uppercase tracking-[0.4em] text-neutral-500"
              >
                Start an Inquiry
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}