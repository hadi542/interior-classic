/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Craftsmanship from "./components/Craftsmanship";
import RecentWork from "./components/RecentWork";
import Testimonials from "./components/Testimonials";
import Atelier from "./components/Atelier";
import WhyUs from "./components/WhyUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen">
      {/* Strategic Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-luxury-gold origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <Portfolio />
        <Craftsmanship />
        <RecentWork />
        <Testimonials />
        <Atelier />
        <WhyUs />
        <Contact />
      </main>
      
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/919731795766"
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl cinematic-glow flex items-center justify-center"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.5c.3 0 .5.1.8.1A8.5 8.5 0 0 1 21 11.5z"></path>
        </svg>
      </motion.a>
    </div>
  );
}
