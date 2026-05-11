"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Excellence() {
  return (
    <section className="bg-white py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-serif text-center mb-20 leading-tight">
          Experience Excellence <br /> In Real Estate
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold leading-tight">
              Your Trusted Partner in Finding the Perfect Home
            </h3>
            <p className="text-neutral-500 font-light leading-relaxed">
              At Aetheria, we believe that buying or selling a home should be an exciting and stress-free experience.
            </p>
            <button className="bg-black text-white px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 transition-colors">
              About Us
            </button>
            
            <div className="pt-10">
              <p className="text-[10px] uppercase tracking-widest text-neutral-400 mb-4">Our Partners:</p>
              <div className="flex gap-6 opacity-40 grayscale">
                <span className="font-bold">POLYMATH</span>
                <span className="font-bold">BOLTSHIFT</span>
              </div>
            </div>
          </div>

          {/* Center Image */}
          <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.pexels.com/photos/17174766/pexels-photo-17174766.jpeg" 
              className="w-full h-full object-cover" 
              alt="Luxury Exterior" 
            />
          </div>

          {/* Right Column */}
          <div className="space-y-12">
            <div className="space-y-4 border-b border-neutral-100 pb-8">
              <h4 className="font-bold">Expert Guidance</h4>
              <p className="text-sm text-neutral-500">Our experienced agents provide professional advice and personalized support.</p>
            </div>
            <div className="space-y-4 border-b border-neutral-100 pb-8">
              <h4 className="font-bold">Wide Property Selection</h4>
              <p className="text-sm text-neutral-500">From luxury homes to budget-friendly apartments, we have something for everyone.</p>
            </div>
            
            <div className="pt-4">
              <p className="text-xs font-bold mb-4">Reviews:</p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-neutral-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-black text-[8px] text-white flex items-center justify-center font-bold">10k+</div>
                </div>
                <div>
                  <p className="text-sm font-bold">4.9</p>
                  <p className="text-[10px] text-neutral-400 uppercase">Customer Ratings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}