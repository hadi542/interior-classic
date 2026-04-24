import { motion } from 'motion/react';
import { PenTool, Sun, Layers, Heart } from 'lucide-react';

const aspects = [
  {
    title: 'Material Purity',
    icon: Layers,
    desc: 'Ethically sourced marbles, hand-carved oaks, and bespoke metals curated for sensory delight.'
  },
  {
    title: 'Play of Light',
    icon: Sun,
    desc: 'Architectural orchestration of natural and ambient light to create evolving emotional moods.'
  },
  {
    title: 'Spatial Drama',
    icon: PenTool,
    desc: 'Intentional use of volume and void to create moments of grandeur and intimate reflection.'
  },
  {
    title: 'Emotional Intel',
    icon: Heart,
    desc: 'Design that anticipates your lifestyle and nurtures the soul of the inhabitants.'
  }
];

export default function Craftsmanship() {
  return (
    <section className="py-32 bg-luxury-mocha text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Our Methodology</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-12">The Central <span className="italic">Craft</span></h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {aspects.map((aspect, i) => (
                <div key={aspect.title} className="group">
                  <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mb-6 group-hover:bg-luxury-gold group-hover:text-white transition-all duration-300">
                    <aspect.icon size={20} />
                  </div>
                  <h4 className="text-xl font-serif mb-3 italic">{aspect.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    {aspect.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="relative"
          >
            <div className="aspect-square rounded-full border border-luxury-gold/20 p-8 md:p-16">
              <div className="aspect-square rounded-full overflow-hidden image-bloom shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=80&w=1200"
                  alt="Craftsmanship"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-luxury-gold/10 mix-blend-overlay" />
              </div>
            </div>
            {/* Floating Detail Circle */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-luxury-ivory rounded-full p-1 shadow-2xl hidden md:flex items-center justify-center overflow-hidden"
            >
               <img
                  src="https://images.unsplash.com/photo-1615529328322-92c9066cc000?auto=format&fit=crop&q=80&w=300"
                  alt="Detail"
                  className="w-full h-full object-cover rounded-full"
                />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
