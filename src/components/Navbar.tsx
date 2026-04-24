import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', href: '#' },
    { title: 'Philosophy', href: '#philosophy' },
    { title: 'Services', href: '#services' },
    { title: 'Portfolio', href: '#portfolio' },
    { title: 'Atelier', href: '#atelier' },
    { title: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-500 border-b ${
        isScrolled ? 'bg-luxury-ivory/95 backdrop-blur-md py-4 border-luxury-blush' : 'bg-transparent py-8 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="hidden md:block text-[10px] uppercase tracking-luxury font-bold text-luxury-mocha/60">
          Bengaluru • Since 2012
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <span className="font-serif text-2xl md:text-3xl italic text-luxury-gold tracking-tighter leading-none mb-1">
            Interior <span className="text-luxury-mocha">Central</span>
          </span>
          <div className="text-[9px] uppercase tracking-[0.4em] opacity-60 text-luxury-mocha font-bold">
            Bespoke Architectural Legacies
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.slice(1, 4).map((link, i) => (
            <motion.a
              key={link.title}
              href={link.href}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-[10px] uppercase tracking-luxury font-bold hover:text-luxury-gold transition-colors text-luxury-mocha/60"
            >
              {link.title}
            </motion.a>
          ))}
          <motion.a
            href="tel:09731795766"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-5 py-2 border border-luxury-gold text-luxury-gold rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-luxury-gold hover:text-white transition-all duration-300"
          >
            Consultation
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-luxury-mocha p-2"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-luxury-ivory border-t border-luxury-blush overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-serif tracking-wide text-luxury-mocha"
                >
                  {link.title}
                </a>
              ))}
              <a
                href="tel:09731795766"
                className="bg-luxury-gold text-white text-center py-4 rounded-xl font-medium"
              >
                Call Concierge
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
