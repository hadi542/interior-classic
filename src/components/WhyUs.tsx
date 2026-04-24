import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  { title: "Multiple Concepts", desc: "Choose from layered design directions personalized for your vision." },
  { title: "Premium Materials", desc: "Direct access to international material libraries and proprietary finishes." },
  { title: "End-to-End Execution", desc: "Complete turnkey project management from blueprints to the final candle." },
  { title: "Personalized Attention", desc: "A dedicated design director and project architect for every home." },
  { title: "State-of-the-art Tech", desc: "Interactive 3D walkthroughs and VR explorations before execution begins." },
  { title: "Lifetime Support", desc: "Long-standing maintenance support for your lifetime home investment." },
];

export default function WhyUs() {
  return (
    <section className="py-32 bg-luxury-mocha text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-20 items-end mb-24">
          <div className="max-w-3xl">
            <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Why Interior Central</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-0 leading-tight">Investment in <span className="italic text-luxury-gold">Legacy</span></h2>
          </div>
          <div className="flex-1 text-white/50 text-base font-light italic border-l border-luxury-gold/30 pl-8 pb-2">
            "Quality is remembered long after the price is forgotten. We build for generations."
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-6 group"
            >
              <div className="mt-1 text-luxury-gold group-hover:scale-125 transition-transform duration-500">
                <CheckCircle2 size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="font-serif text-2xl mb-3 text-white group-hover:text-luxury-gold transition-colors duration-300">{benefit.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed font-light">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
