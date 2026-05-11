"use client";
import { motion, MotionValue, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface HeroProps {
  scrollYProgress: MotionValue<number>;
}

export default function Hero({ scrollYProgress }: HeroProps) {
  const mainTitleY = useTransform(scrollYProgress, [0, 0.2], [0, -150]);
  const mainTitleOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.15]);

  return (
    <>
      <div className="fixed inset-0 z-0 h-screen w-full overflow-hidden">
  <motion.img
    style={{ scale: imageScale }}
    src="https://images.pexels.com/photos/323775/pexels-photo-323775.jpeg"
    alt="Aetheria Luxury Villa"
    className="w-full h-full object-cover brightness-[0.7]"
  />
  {/* BLACK OVERLAY LAYER */}
<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-10" />
</div>

      <section className="relative h-screen w-full overflow-visible z-10">
        {/* LAYER 1: SKY BRANDING */}
        <motion.div
          style={{ y: mainTitleY, opacity: mainTitleOpacity }}
          className="relative h-full flex flex-col items-center pt-[15vh] text-white"
        >
          <h1 className="text-[18vw] font-bold tracking-tighter uppercase mix-blend-overlay text-gray-300">
            AETHERIA
          </h1>
          <p className="uppercase tracking-[0.8em] text-[10px] opacity-70">
            The Art of Architecture
          </p>
        </motion.div>

        {/* LAYER 2: WINDOW TEXT (Fixed Visibility) */}
        <div className="absolute top-[128%] left-10 md:left-24 z-[100] flex flex-col gap-6 text-white max-w-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-white opacity-60"></div>
            <span className="text-[10px] uppercase tracking-[0.5em] font-medium">Harmony in Living</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif italic leading-[1.1]">
            Life in Balance — <br /> Discovery at Aetheria
          </h2>
          <button className="mt-4 flex items-center gap-4 bg-white text-black px-10 py-5 rounded-sm text-[10px] uppercase tracking-[0.3em] font-bold w-fit hover:bg-black hover:text-white transition-all duration-700">
            Get a Consultation <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}