import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { Calendar, Clock, Award, MapPin } from 'lucide-react';

const counters = [
  {
    icon: Clock,
    value: 42,
    suffix: '+',
    label: 'Years of Experience',
    desc: 'Since 1984',
  },
  {
    icon: Calendar,
    value: 1984,
    suffix: '',
    label: 'Year Established',
    desc: 'Four Decades',
  },
  {
    icon: Award,
    value: 100,
    suffix: '%',
    label: 'Commitment To Quality',
    desc: 'Guaranteed',
  },
  {
    icon: MapPin,
    value: 9,
    suffix: '+',
    label: 'Cities Covered',
    desc: 'Delhi NCR',
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="py-20 md:py-28 bg-brand-gray relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            Our Track Record
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Experience That{' '}
            <span className="green-gradient-text">Speaks</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Numbers that reflect our commitment to excellence since 1984.
          </p>
        </motion.div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {counters.map((counter, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl p-8 text-center premium-shadow hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-green/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-green transition-colors duration-300">
                <counter.icon size={28} className="text-brand-green group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-brand-green font-[Playfair_Display] mb-2">
                {inView ? (
                  <CountUp
                    end={counter.value}
                    duration={2.5}
                    suffix={counter.suffix}
                    separator=""
                  />
                ) : (
                  `0${counter.suffix}`
                )}
              </div>
              <p className="text-gray-900 font-semibold mb-1">{counter.label}</p>
              <p className="text-brand-gold text-sm">{counter.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
