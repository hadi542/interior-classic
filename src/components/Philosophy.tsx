import { motion } from 'motion/react';

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative py-32 md:py-48 bg-luxury-champagne overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-luxury-blush/10 skew-x-12 translate-x-20" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-hero overflow-hidden image-bloom shadow-2xl cinematic-glow">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
              alt="Design Philosophy"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Accent Box */}
          <div className="absolute -bottom-10 -right-10 w-2/3 p-10 bg-white soft-shadow rounded-gallery-bottom hidden md:block border border-luxury-blush">
            <span className="text-luxury-gold text-4xl font-serif mb-4 block italic">"</span>
            <p className="text-luxury-taupe italic text-lg leading-relaxed font-serif">
              Design is not what we see, but what we feel in the quiet moments between light and shadow.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <span className="text-luxury-gold uppercase tracking-luxury text-[10px] font-bold mb-6 block">Our Essence</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-luxury-mocha leading-tight mb-8">
            The Soul of <br />
            <span className="italic text-luxury-gold">Luxury Living</span>
          </h2>
          
          <div className="space-y-6 text-luxury-taupe text-base font-light leading-relaxed">
            <p>
              At Interior Central, we believe a home is more than a structure; it is a living legacy. Our philosophy is rooted in the convergence of light, space, and soul—creating environments that don't just display wealth, but radiate character.
            </p>
            <p>
              Born in Bengaluru, our studio bridges the gap between grand architectural vision and intimate artisanal detail. We orchestrate the drama of space to evoke emotion.
            </p>
          </div>

          <motion.div 
            whileHover={{ x: 10 }}
            className="mt-12 flex items-center gap-4 text-luxury-mocha text-[10px] uppercase tracking-luxury font-bold cursor-pointer"
          >
            <span className="text-luxury-gold">The Story of Our Craft</span>
            <div className="h-px w-20 bg-luxury-blush" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
