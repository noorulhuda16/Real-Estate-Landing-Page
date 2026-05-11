export default function Philosophy() {
  return (
    <section className="relative z-40 bg-[#F5F5F5] pt-32 pb-60 px-10 rounded-t-[40px] md:rounded-t-[100px] shadow-[0_-20px_60px_rgba(0,0,0,0.3)] mt-[100vh]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
        <div className="space-y-12">
          <span className="inline-block px-4 py-1 border border-black/10 rounded-full text-[9px] uppercase tracking-widest text-neutral-400">
            Philosophy
          </span>
          <h3 className="text-5xl md:text-8xl font-serif leading-none italic">
            Breathe <br /> Modernity.
          </h3>
        </div>
        <div className="flex flex-col justify-end">
          <p className="text-xl text-neutral-500 leading-relaxed max-w-lg">
            Aetheria represents a shift in luxury—where the focus is on the
            stillness between the walls.
          </p>
        </div>
      </div>
    </section>
  );
}