import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Building2, Shield, Users, Award, Clock, MapPin } from 'lucide-react';
import CountUp from 'react-countup';

const features = [
  { icon: Building2, title: 'Established in 1984', desc: 'Four decades of building excellence' },
  { icon: Shield, title: 'Waterproofing Specialists', desc: 'Expert leak & seepage solutions' },
  { icon: Users, title: 'Trusted by Clients', desc: 'Residential & commercial projects' },
  { icon: Award, title: 'Rehabilitation Experts', desc: 'Structural repair & strengthening' },
  { icon: Clock, title: '42+ Years Serving', desc: 'Consistent quality since day one' },
  { icon: MapPin, title: 'Delhi NCR Coverage', desc: 'Full coverage across the region' },
];

export default function Legacy() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="legacy" className="py-20 md:py-28 bg-brand-gray relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            Our Legacy
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Four Decades of{' '}
            <span className="green-gradient-text">Construction Excellence</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Since 1984, Laxmi Building Constructions has been the trusted name for construction, waterproofing, and civil contracting across Delhi NCR.
          </p>
        </motion.div>

        {/* Animated Counter */}
        <motion.div
          ref={ref}
          className="flex justify-center mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white rounded-3xl px-12 py-8 premium-shadow text-center">
            <div className="text-5xl md:text-7xl font-bold text-brand-green font-[Playfair_Display]">
              {inView ? <CountUp end={42} duration={2.5} suffix="+" /> : '0+'}
            </div>
            <p className="text-gray-600 mt-2 text-lg font-medium">Years of Experience</p>
            <p className="text-brand-gold text-sm mt-1">Serving Delhi Since 1984</p>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl p-6 premium-shadow hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-brand-green/10 flex items-center justify-center mb-4 group-hover:bg-brand-green transition-colors duration-300">
                <feature.icon size={26} className="text-brand-green group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
