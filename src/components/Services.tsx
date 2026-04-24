import { motion } from 'motion/react';
import { Layout, Home, Coffee, Sofa, Bed, Castle, Hotel } from 'lucide-react';

const services = [
  {
    title: 'Bespoke Architecture',
    desc: 'Visionary structures that redefine the Bengaluru skyline.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    icon: Castle,
  },
  {
    title: 'Luxury Full-Home Interiors',
    desc: 'Turnkey solutions that weave elegance into every floor.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    icon: Hotel,
  },
  {
    title: 'Artisanal Modular Kitchens',
    desc: 'State-of-the-art culinary workshops with a soul.',
    image: 'https://images.unsplash.com/photo-1556911223-e15b4c489fd3?auto=format&fit=crop&q=80&w=800',
    icon: Coffee,
  },
  {
    title: 'Opulent Living Rooms',
    desc: 'Theatrical spaces designed for grand conversations.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    icon: Sofa,
  },
  {
    title: 'Serene Master Bedrooms',
    desc: 'Private retreats for absolute rest and restoration.',
    image: 'https://images.unsplash.com/photo-1616594111791-ad180909564c?auto=format&fit=crop&q=80&w=800',
    icon: Bed,
  },
  {
    title: 'Private Villas & Penthouses',
    desc: 'Uncompromised luxury for the city\'s elite.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    icon: Home,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl text-luxury-mocha"
          >
            Signature <span className="italic">Creations</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={`group relative h-[500px] overflow-hidden soft-shadow ${
                i % 3 === 0 ? 'rounded-hero' : 
                i % 3 === 1 ? 'rounded-gallery-top' : 'rounded-gallery-bottom'
              }`}
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-mocha/90 via-luxury-mocha/20 to-transparent" />
              <div className="glow-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full border border-luxury-gold/30 gold-accent group-hover:bg-luxury-gold group-hover:text-white transition-all duration-500 text-luxury-gold">
                  <service.icon size={20} />
                </div>
                <h3 className="text-white font-serif text-2xl mb-3 italic">
                  {service.title}
                </h3>
                <p className="text-white/60 font-light text-[11px] tracking-luxury uppercase font-bold">
                  {service.desc}
                </p>
                <div className="mt-8 flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-8 h-[1px] bg-luxury-gold"></div>
                  <span className="text-luxury-gold uppercase tracking-luxury text-[9px] font-bold">
                    View Portfolio Collection
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
