import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Aditya Hegde",
    role: "CEO, Tech Venture",
    text: "Interior Central didn't just design my home; they curated an experience. The way they handle light in the living area is nothing short of magical. JP Nagar finally has a studio that understands global luxury.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200"
  },
  {
    name: "Dr. Kavitha S.",
    role: "Aesthetic Physician",
    text: "The artisanal modular kitchen they delivered is the heart of our villa. The attention to material purity and the seamless integration of technology is world-class. Absolute perfection.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
  },
  {
    name: "Vikram Malhotra",
    role: "Venture Capitalist",
    text: "Truly bespoke. Every piece of furniture, every light fixture feels like it was born from our conversations. They have an emotional intelligence in design that is rare to find.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-luxury-ivory relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] opacity-[0.02] font-serif select-none pointer-events-none whitespace-nowrap">
        VOICES OF LUXURY
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Testimonials</span>
        <h2 className="font-serif text-4xl md:text-6xl text-luxury-mocha mb-20">Voices of <span className="italic">Distinction</span></h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-10 rounded-[32px] shadow-xl relative group hover:-translate-y-4 transition-all duration-500"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-luxury-gold text-white rounded-full flex items-center justify-center shadow-lg cinematic-glow">
                <Quote size={20} fill="currentColor" />
              </div>
              
              <div className="flex items-center justify-center gap-1 text-luxury-gold mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>

              <p className="text-luxury-taupe text-lg leading-relaxed mb-8 italic font-light">" {t.text} "</p>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-4 p-1 ring-2 ring-luxury-gold/20">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-full h-full object-cover rounded-full grayscale-[50%] group-hover:grayscale-0 transition-all duration-500 opacity-100"
                  />
                </div>
                <h5 className="font-serif text-xl text-luxury-mocha mb-1">{t.name}</h5>
                <p className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <span className="text-luxury-mocha/60 text-sm tracking-widest uppercase font-bold">
            Average Rating: <span className="text-luxury-gold">4.7 / 5</span> Based on 808+ Google Reviews
          </span>
        </div>
      </div>
    </section>
  );
}
