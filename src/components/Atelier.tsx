import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export default function Atelier() {
  return (
    <section id="atelier" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="w-full lg:w-1/2">
            <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Experience Our World</span>
            <h2 className="font-serif text-4xl md:text-6xl text-luxury-mocha leading-tight mb-8">
              The JP Nagar <br />
              <span className="italic">Atelier Experience</span>
            </h2>
            <p className="text-luxury-taupe text-lg font-light leading-relaxed mb-10 max-w-lg">
              Visit our state-of-the-art studio at JP Nagar 8th Phase. A multi-level sensory experience where you can touch our material library, feel the flow of crafted spaces, and begin your home discovery journey with our master architects.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold flex-shrink-0 mt-1">
                  <MapPin size={18} />
                </div>
                <div>
                  <h5 className="font-serif text-lg text-luxury-mocha">Principal Studio</h5>
                  <p className="text-luxury-taupe text-sm font-light">#38, Nagachandra, KBL Elite Layout, JP Nagar 8th Phase, Bengaluru 560083</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold flex-shrink-0 mt-1">
                  <Navigation size={18} />
                </div>
                <div>
                  <h5 className="font-serif text-lg text-luxury-mocha">Private Gallery Tours</h5>
                  <p className="text-luxury-taupe text-sm font-light">By Appointment Only • Monday to Saturday • 10:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>

            <button className="px-10 py-5 bg-luxury-mocha text-white font-medium tracking-wider uppercase text-sm rounded-full overflow-hidden shadow-2xl transition-all hover:bg-luxury-gold">
              Begin Virtual Tour
            </button>
          </div>

          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-6 h-[650px]">
             <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="col-span-2 relative rounded-hero overflow-hidden image-bloom soft-shadow"
             >
                <img
                  src="https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?auto=format&fit=crop&q=80&w=1200"
                  alt="Studio Atelier"
                  className="w-full h-full object-cover"
                />
                <div className="glow-overlay absolute inset-0" />
             </motion.div>
             <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-gallery-top overflow-hidden image-bloom soft-shadow"
             >
                <img
                  src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=800"
                  alt="Studio Detail"
                  className="w-full h-full object-cover"
                />
             </motion.div>
             <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative rounded-gallery-bottom overflow-hidden image-bloom soft-shadow border border-luxury-blush"
             >
                <img
                  src="https://images.unsplash.com/photo-1621600411688-4be93cd68504?auto=format&fit=crop&q=80&w=800"
                  alt="Studio Samples"
                  className="w-full h-full object-cover brightness-95"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-white/40 backdrop-blur-sm p-8 w-[80%] h-[80%] flex flex-col justify-center items-center border border-white/30 text-center">
                      <div className="text-luxury-mocha/60 text-[9px] uppercase tracking-luxury font-bold mb-2">Curation</div>
                      <div className="font-serif text-lg italic text-luxury-mocha">Material Theatre</div>
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
