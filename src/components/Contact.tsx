import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-luxury-champagne">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="bg-white rounded-[48px] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-luxury-blush/30">
          
          <div className="w-full lg:w-[40%] bg-luxury-mocha p-12 md:p-20 text-white relative">
             <div className="absolute top-0 left-0 w-full h-full z-0 opacity-10">
                <img 
                  src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800" 
                  alt="Contact BG" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="relative z-10">
                <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Contact Us</span>
                <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Begin Your <br /><span className="italic">Legacy</span></h2>
                <p className="text-white/60 text-base font-light leading-relaxed mb-12">
                  Let's craft the sanctuary your journey deserves. Connect with our principal architects today.
                </p>

                <div className="space-y-8">
                  <a href="tel:09731795766" className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-white transition-all">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Direct Concierge</p>
                      <p className="text-xl font-serif">097317 95766</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-white transition-all">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">Send a Brief</p>
                      <p className="text-xl font-serif">studio@interiorcentral.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-white transition-all">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">The Atelier</p>
                      <p className="text-sm font-serif">JP Nagar 8th Phase, Bengaluru</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>

          <div className="w-full lg:w-[60%] p-12 md:p-20">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-taupe">Full Identity</label>
                  <input 
                    type="text" 
                    placeholder="E.g. Vikram Malhotra"
                    className="w-full bg-luxury-ivory/50 border-b border-luxury-gold/20 p-4 focus:border-luxury-gold focus:outline-none transition-all placeholder:text-luxury-mocha/20 font-light"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-taupe">Phone Registry</label>
                  <input 
                    type="tel" 
                    placeholder="+91"
                    className="w-full bg-luxury-ivory/50 border-b border-luxury-gold/20 p-4 focus:border-luxury-gold focus:outline-none transition-all placeholder:text-luxury-mocha/20 font-light"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-taupe">Project Intent</label>
                <select className="w-full bg-luxury-ivory/50 border-b border-luxury-gold/20 p-4 focus:border-luxury-gold focus:outline-none transition-all font-light text-luxury-mocha/50 appearance-none">
                  <option>Full Home Luxury Interior</option>
                  <option>Bespoke Villa Architecture</option>
                  <option>Modular Kitchen Transformation</option>
                  <option>Corporate Experience Center</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-taupe">The Vision</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your sanctuary dream..."
                  className="w-full bg-luxury-ivory/50 border-b border-luxury-gold/20 p-4 focus:border-luxury-gold focus:outline-none transition-all placeholder:text-luxury-mocha/20 font-light"
                />
              </div>
              
              <button className="w-full md:w-auto px-12 py-6 bg-luxury-gold text-white font-medium tracking-[0.2em] uppercase text-sm rounded-xl overflow-hidden shadow-2xl transition-all hover:bg-luxury-mocha flex items-center justify-center gap-3">
                Send Private Request
                <Send size={16} strokeWidth={1.5} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
