import { Instagram, Youtube, Pin as Pinterest, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-ivory border-t border-luxury-gold/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <span className="font-serif text-3xl tracking-tighter text-luxury-mocha mb-8 block">
              INTERIOR <span className="text-luxury-gold italic">CENTRAL</span>
            </span>
            <p className="text-luxury-taupe text-base font-light leading-relaxed max-w-sm mb-10">
              Bengaluru’s premier luxury architecture and interior design studio. We don't build houses; we craft timeless legacies where every detail is an expression of soul.
            </p>
            <div className="flex gap-6">
              {[Instagram, Youtube, Pinterest, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-mocha hover:bg-luxury-gold hover:text-white hover:border-luxury-gold transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-serif text-xl text-luxury-mocha mb-8 italic">The Studio</h5>
            <ul className="space-y-4">
              <li><a href="#philosophy" className="text-sm text-luxury-taupe hover:text-luxury-gold transition-colors font-light tracking-luxury uppercase text-[9px] font-bold">Philosophy</a></li>
              <li><a href="#services" className="text-sm text-luxury-taupe hover:text-luxury-gold transition-colors font-light tracking-luxury uppercase text-[9px] font-bold">Services</a></li>
              <li><a href="#portfolio" className="text-sm text-luxury-taupe hover:text-luxury-gold transition-colors font-light tracking-luxury uppercase text-[9px] font-bold">The Archive</a></li>
              <li><a href="#atelier" className="text-sm text-luxury-taupe hover:text-luxury-gold transition-colors font-light tracking-luxury uppercase text-[9px] font-bold">JP Nagar Atelier</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif text-xl text-luxury-mocha mb-8 italic">Contact</h5>
            <p className="text-sm text-luxury-taupe font-light mb-6 leading-relaxed">
              #38, Nagachandra, KBL Elite Layout, <br />
              JP Nagar 8th Phase, Bengaluru 560083
            </p>
            <p className="text-xl font-serif text-luxury-mocha mb-2 tracking-widest">097317 95766</p>
            <p className="text-[9px] uppercase tracking-luxury text-luxury-gold font-bold">Private Inquiries Only</p>
          </div>
        </div>

        <div className="border-t border-luxury-blush pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[9px] uppercase tracking-luxury text-luxury-taupe/60 font-bold text-center">
            © {currentYear} Interior Central. Crafting Timeless Sanctuaries.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[9px] uppercase tracking-luxury text-luxury-taupe/60 font-bold hover:text-luxury-gold transition-colors">Privacy Policy</a>
            <a href="#" className="text-[9px] uppercase tracking-luxury text-luxury-taupe/60 font-bold hover:text-luxury-gold transition-colors">Digital Legacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
