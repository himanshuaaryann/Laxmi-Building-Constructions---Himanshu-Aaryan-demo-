import { motion } from 'framer-motion';
import { Phone, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';

const trustBadges = [
  'Since 1984',
  '42+ Years Experience',
  'Waterproofing Specialists',
  'Civil Construction Experts',
  'Trusted Across Delhi NCR',
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
          alt="Construction site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-brand-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-green px-4 py-2 rounded-full text-sm font-semibold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
              Serving Delhi Since 1984
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 font-[Playfair_Display]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Building Trust{' '}
              <span className="green-gradient-text">Since 1984</span>
            </motion.h1>

            <motion.p
              className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              For over four decades, Laxmi Building Constructions has delivered waterproofing, civil contracting, renovation, repair, and construction solutions across Delhi with unmatched reliability and expertise.
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              className="flex flex-wrap gap-3 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {trustBadges.map((badge, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-full text-xs md:text-sm text-gray-700 shadow-sm"
                >
                  <CheckCircle size={14} className="text-brand-green" />
                  {badge}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3.5 rounded-full font-semibold text-sm hover:bg-brand-green-dark transition-all hover:shadow-xl hover:-translate-y-0.5"
              >
                Get Free Consultation
                <ArrowRight size={16} />
              </a>
              <a
                href="tel:+919654084962"
                className="inline-flex items-center gap-2 bg-white border-2 border-brand-green text-brand-green px-6 py-3.5 rounded-full font-semibold text-sm hover:bg-brand-green hover:text-white transition-all"
              >
                <Phone size={16} />
                Call Now
              </a>
            </motion.div>

            {/* Phone Number Display */}
            <motion.div
              className="mt-8 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center">
                <Phone size={20} className="text-brand-gold" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Call us anytime</p>
                <a href="tel:+919654084962" className="text-lg font-bold text-gray-900 hover:text-brand-green transition-colors">
                  +91 96540 84962
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right - Stats Card */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              <div className="glass-card rounded-3xl p-8 premium-shadow-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-brand-green/5 rounded-2xl">
                    <p className="text-3xl md:text-4xl font-bold text-brand-green font-[Playfair_Display]">42+</p>
                    <p className="text-sm text-gray-600 mt-1">Years Experience</p>
                  </div>
                  <div className="text-center p-4 bg-brand-gold/5 rounded-2xl">
                    <p className="text-3xl md:text-4xl font-bold text-brand-gold font-[Playfair_Display]">1984</p>
                    <p className="text-sm text-gray-600 mt-1">Established</p>
                  </div>
                  <div className="text-center p-4 bg-brand-green/5 rounded-2xl">
                    <p className="text-3xl md:text-4xl font-bold text-brand-green font-[Playfair_Display]">100%</p>
                    <p className="text-sm text-gray-600 mt-1">Quality Commitment</p>
                  </div>
                  <div className="text-center p-4 bg-brand-gold/5 rounded-2xl">
                    <p className="text-3xl md:text-4xl font-bold text-brand-gold font-[Playfair_Display]">Delhi</p>
                    <p className="text-sm text-gray-600 mt-1">NCR Coverage</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Need urgent help?</p>
                      <p className="text-brand-green font-semibold">We respond within 30 minutes</p>
                    </div>
                    <a
                      href="https://wa.me/918725838779"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-600 transition-colors shadow-lg"
                    >
                      <MessageCircle size={22} className="text-white" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -top-4 -right-4 bg-brand-gold text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ISO Certified
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
