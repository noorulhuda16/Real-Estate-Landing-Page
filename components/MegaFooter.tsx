export default function MegaFooter() {
  return (
<footer className="relative z-[60] bg-[#0A0A0A] text-white pt-32 pb-10 px-10">
          <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-2">
            <h2 className="text-7xl font-serif italic mb-8">Aetheria.</h2>
            <p className="text-neutral-500 max-w-sm uppercase tracking-widest text-[10px]">
              Crafting luxury residences for the visionaries of tomorrow.
            </p>
          </div>
          <div className="space-y-4">
            <p className="text-luxury-gold uppercase tracking-widest text-[10px] mb-6">Navigation</p>
            {["Portfolio", "Philosophy", "Services", "Press", "Contact"].map(link => (
              <a key={link} href="#" className="block text-sm hover:translate-x-2 transition-transform">{link}</a>
            ))}
          </div>
          <div className="space-y-4">
            <p className="text-luxury-gold uppercase tracking-widest text-[10px] mb-6">Connect</p>
            {["Instagram", "LinkedIn", "YouTube", "Twitter"].map(link => (
              <a key={link} href="#" className="block text-sm hover:translate-x-2 transition-transform">{link}</a>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-10 text-[10px] uppercase tracking-[0.4em] text-neutral-600">
          <p>© 2026 Aetheria Development Group</p>
          <p>Privacy / Cookies / Terms</p>
        </div>
      </div>
    </footer>
  );
}