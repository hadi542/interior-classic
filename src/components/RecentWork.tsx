import { motion } from 'motion/react';

const latestWork = [
  { id: 1, title: 'The JP Nagar Conservatory', location: 'Bengaluru', image: 'https://images.unsplash.com/photo-1600607687813-991ae88ca6f9?q=80&w=800' },
  { id: 2, title: 'Marble & Mocha Estate', location: 'Whitefield', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6f3ea?q=80&w=800' },
  { id: 3, title: 'Aurelian Penthouse', location: 'Koramangala', image: 'https://images.unsplash.com/photo-1600210492243-20d2cb2f190e?q=80&w=800' },
  { id: 4, title: 'Modern Zen Residence', location: 'HSR Layout', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800' },
];

export default function RecentWork() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">New Chapter</span>
        <h2 className="font-serif text-4xl md:text-6xl text-luxury-mocha">Recent <span className="italic">Transformations</span></h2>
      </div>

      <div className="flex gap-8 overflow-x-auto pb-12 px-6 md:px-12 scrollbar-none snap-x">
        {latestWork.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="flex-none w-[300px] md:w-[450px] group transition-all snap-start"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-3xl mb-6 shadow-xl relative image-bloom">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-100"
              />
              <div className="absolute inset-0 bg-luxury-mocha/10 group-hover:bg-transparent transition-colors" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-serif text-xl text-luxury-mocha mb-1">{project.title}</h4>
                <p className="text-luxury-taupe text-xs tracking-widest uppercase opacity-60 font-bold">{project.location}</p>
              </div>
              <div className="w-10 h-px bg-luxury-gold" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
