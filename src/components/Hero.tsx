import { motion, useScroll, useTransform } from 'motion/react';
import { Star, ChevronDown } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col md:flex-row bg-luxury-ivory pt-24">
      {/* Left Branding Pane */}
      <div className="w-full md:w-[420px] lg:w-[500px] p-8 md:p-16 flex flex-col justify-center border-r border-luxury-blush">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-luxury-gold tracking-widest font-bold">★★★★★</span>
            <span className="opacity-60 text-luxury-mocha tracking-widest font-bold uppercase text-[9px]">4.7/5 (808 REVIEWS)</span>
          </div>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] italic text-luxury-mocha">
            Where <span className="text-luxury-gold">Light</span>,<br/>
            Space & Soul<br/>
            Converge.
          </h2>
          
          <p className="text-sm leading-relaxed text-luxury-taupe pr-6 md:pr-12">
            Crafting sanctuaries where light dances, spaces breathe, and homes become timeless legacies. Experience the pinnacle of luxury design at our JP Nagar Atelier.
          </p>

          <div className="pt-6 flex items-center space-x-4">
            <div className="w-12 h-[1px] bg-luxury-gold"></div>
            <span className="text-[10px] uppercase tracking-luxury text-luxury-gold font-bold">
              JP Nagar • Bengaluru
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <a
              href="#portfolio"
              className="bg-luxury-mocha text-white text-[10px] font-bold uppercase tracking-luxury px-8 py-3.5 rounded-full hover:bg-luxury-gold transition-all text-center"
            >
              Explore Archive
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 border border-luxury-gold text-luxury-gold rounded-full text-[10px] uppercase tracking-luxury font-bold hover:bg-luxury-gold hover:text-white transition-all text-center"
            >
              Book Private Tour
            </a>
          </div>
        </motion.div>

        <div className="mt-20 space-y-4 hidden md:block">
          <div className="flex justify-between items-end border-b border-luxury-blush pb-4">
            <div>
              <div className="text-[9px] uppercase tracking-luxury opacity-50 font-bold">Private Studio</div>
              <div className="text-sm font-serif italic text-luxury-mocha">#38, KBL Elite Layout, JP Nagar</div>
            </div>
            <div className="text-right font-mono text-xs text-luxury-gold tracking-widest">097317 95766</div>
          </div>
        </div>
      </div>

      {/* Right Visual Pane */}
      <div className="flex-grow p-8 md:p-12 bg-luxury-champagne flex items-center justify-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="relative w-full max-w-3xl aspect-[4/5] md:aspect-auto md:h-full max-h-[800px]"
        >
          <div className="w-full h-full bg-luxury-blush rounded-hero soft-shadow overflow-hidden relative image-bloom">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1600"
              alt="Signature Estate"
              className="w-full h-full object-cover opacity-100 transition-transform duration-1000 hover:scale-105"
            />
            <div className="glow-overlay absolute inset-0 pointer-events-none" />
            <div className="absolute bottom-12 left-12 text-white z-10 hidden md:block">
              <div className="text-[10px] uppercase tracking-luxury opacity-80 mb-2 font-bold">Featured Masterpiece</div>
              <div className="font-serif text-3xl italic">The Vaikuntha Villa</div>
            </div>
          </div>
          
          <div className="mt-6 flex justify-between items-center px-4">
            <span className="text-[11px] uppercase tracking-luxury opacity-60 text-luxury-mocha font-bold">01 / Bespoke Architecture</span>
            <div className="h-[1px] w-20 bg-luxury-gold/30"></div>
          </div>
        </motion.div>
      </div>

      {/* Floating Status Bar - Design Element */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex items-center bg-white/80 backdrop-blur-xl px-8 py-4 rounded-full border border-luxury-gold/20 soft-shadow space-x-10 z-[30]">
        <div className="flex items-center space-x-3 border-r border-luxury-blush pr-10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-bold uppercase tracking-luxury text-luxury-mocha">Consultants Online</span>
        </div>
        <div className="flex items-center space-x-6">
          <span className="text-[11px] font-serif italic text-luxury-taupe">Begin Your Legacy</span>
          <button className="bg-luxury-mocha text-white text-[9px] font-bold uppercase tracking-luxury px-6 py-2.5 rounded-full hover:bg-luxury-gold transition-colors">
            WhatsApp Atelier
          </button>
        </div>
      </div>
    </section>
  );
}
