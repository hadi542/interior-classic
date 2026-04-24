import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const categories = ['All', 'Living Rooms', 'Kitchens', 'Bedrooms', 'Villas', 'Architecture'];

const masterpieces = [
  { id: 1, title: 'The Ethereal Villa', category: 'Villas', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Celestial Loft', category: 'Living Rooms', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Ivory Sanctuary', category: 'Bedrooms', image: 'https://images.unsplash.com/photo-1616594111791-ad180909564c?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Gold-Vein Culinary', category: 'Kitchens', image: 'https://images.unsplash.com/photo-1556911223-e15b4c489fd3?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Nagachandra Residence', category: 'Architecture', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'The JP Nagar Estate', category: 'Villas', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
  { id: 7, title: 'Minimalist Drama', category: 'Living Rooms', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800' },
  { id: 8, title: 'Moonlight Boudoir', category: 'Bedrooms', image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&q=80&w=800' },
  { id: 9, title: 'Champagne Kitchen', category: 'Kitchens', image: 'https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?auto=format&fit=crop&q=80&w=800' },
  { id: 10, title: 'South Bengaluru Penthouse', category: 'Architecture', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
  { id: 11, title: 'The Zen Atrium', category: 'Living Rooms', image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=800' },
  { id: 12, title: 'Art Deco Revival', category: 'Villas', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800' },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filteredItems = masterpieces.filter(item => 
    filter === 'All' ? true : item.category === filter
  );

  return (
    <section id="portfolio" className="py-32 bg-[#F9F7F3]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-luxury-gold uppercase tracking-luxury text-[10px] font-bold mb-4 block">Archive</span>
            <h2 className="font-serif text-4xl md:text-6xl text-luxury-mocha mb-0">Featured <span className="italic text-luxury-gold">Masterpieces</span></h2>
          </div>
          <div className="flex flex-wrap gap-4 md:gap-8 border-b border-luxury-blush pb-4 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[9px] uppercase tracking-luxury font-bold transition-all ${
                  filter === cat ? 'text-luxury-gold' : 'text-luxury-mocha/40 hover:text-luxury-mocha'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative aspect-[3/4] cursor-pointer"
              >
                <div className={`w-full h-full overflow-hidden soft-shadow relative image-bloom ${
                  idx % 4 === 0 ? 'rounded-hero' : 
                  idx % 4 === 1 ? 'rounded-gallery-top' :
                  idx % 4 === 2 ? 'rounded-gallery-bottom' : 'rounded-3xl'
                }`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-100"
                  />
                  <div className="glow-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-luxury-mocha/80 to-transparent">
                    <span className="text-white/60 text-[9px] uppercase tracking-luxury font-bold block mb-1">{item.category}</span>
                    <h3 className="text-white font-serif text-xl italic">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
