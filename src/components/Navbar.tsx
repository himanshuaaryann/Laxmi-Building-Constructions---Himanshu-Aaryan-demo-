import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#legacy' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Us', href: '#why-choose-us' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-brand-green text-white text-xs py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-brand-gold" />
              New Delhi
            </span>
            <span className="hidden md:inline text-brand-gold/60">|</span>
            <span className="hidden md:inline">Serving Delhi Since 1984</span>
          </div>
          <a href="tel:+918725838779" className="flex items-center gap-1 hover:text-brand-gold transition-colors">
            <Phone size={12} />
            +91 87258 38779
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <motion.nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-100'
            : 'bg-white shadow-sm'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-green flex items-center justify-center">
                <span className="text-white font-bold text-lg md:text-xl font-[Playfair_Display]">L</span>
              </div>
              <div className="hidden sm:block">
                <h2 className="text-brand-green font-bold text-sm md:text-base leading-tight font-[Playfair_Display]">
                  LAXMI BUILDING
                </h2>
                <p className="text-[10px] md:text-xs text-gray-500 tracking-wider uppercase">
                  Constructions
                </p>
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-700 hover:text-brand-green font-medium transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+918725838779"
                className="text-sm font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
              >
                +91 87258 38779
              </a>
              <a
                href="#contact"
                className="bg-brand-green text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-green-dark transition-all hover:shadow-lg"
              >
                Get Free Quote
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-brand-green"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 px-4 text-gray-700 hover:text-brand-green hover:bg-brand-gray rounded-lg transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-gray-100 mt-4">
                  <a
                    href="tel:+918725838779"
                    className="flex items-center gap-2 py-3 px-4 text-brand-green font-semibold"
                  >
                    <Phone size={18} />
                    +91 87258 38779
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="block mx-4 mt-2 bg-brand-green text-white text-center py-3 rounded-full font-semibold"
                  >
                    Get Free Quote
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
