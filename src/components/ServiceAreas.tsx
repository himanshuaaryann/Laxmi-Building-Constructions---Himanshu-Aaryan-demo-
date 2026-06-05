import { motion } from 'framer-motion';
import { MapPin, CheckCircle } from 'lucide-react';

const areas = [
  { name: 'South Delhi', desc: 'Vasant Kunj, Saket, Hauz Khas' },
  { name: 'North Delhi', desc: 'Rohini, Pitampura, Model Town' },
  { name: 'East Delhi', desc: 'Laxmi Nagar, Preet Vihar, Mayur Vihar' },
  { name: 'West Delhi', desc: 'Rajouri Garden, Janakpuri, Punjabi Bagh' },
  { name: 'Central Delhi', desc: 'Connaught Place, Karol Bagh, Civil Lines' },
  { name: 'Noida', desc: 'Sector 18, Noida Extension, Greater Noida' },
  { name: 'Gurgaon', desc: 'DLF, Golf Course Road, Sohna Road' },
  { name: 'Ghaziabad', desc: 'Indirapuram, Vaishali, Raj Nagar' },
  { name: 'Faridabad', desc: 'Sector 15, Ballabgarh, Old Faridabad' },
];

export default function ServiceAreas() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
              Coverage Area
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-[Playfair_Display]">
              Serving All of{' '}
              <span className="green-gradient-text">Delhi NCR</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
              Laxmi Building Constructions provides comprehensive construction and waterproofing services across all major areas of Delhi NCR. Wherever you are, we are just a call away.
            </p>

            <div className="flex items-center gap-4 bg-brand-green/5 rounded-2xl p-5">
              <div className="w-14 h-14 rounded-xl bg-brand-green flex items-center justify-center flex-shrink-0">
                <MapPin size={26} className="text-white" />
              </div>
              <div>
                <p className="text-gray-900 font-bold text-lg">Full Delhi NCR Coverage</p>
                <p className="text-gray-600 text-sm">9+ major areas served since 1984</p>
              </div>
            </div>
          </motion.div>

          {/* Right - Areas Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {areas.map((area, i) => (
              <motion.div
                key={i}
                className="bg-brand-gray rounded-xl p-4 border border-gray-100 hover:border-brand-green/30 hover:shadow-md transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-brand-green flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-gray-900 font-bold text-sm">{area.name}</h3>
                    <p className="text-gray-500 text-xs mt-0.5">{area.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
