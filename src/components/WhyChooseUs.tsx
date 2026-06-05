import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Gem, BadgeCheck, Truck, Droplets, ClipboardList } from 'lucide-react';

const reasons = [
  { icon: Calendar, title: 'Since 1984', desc: 'Four decades of proven excellence in construction' },
  { icon: Clock, title: '42+ Years Experience', desc: 'Deep industry knowledge and expertise' },
  { icon: Users, title: 'Skilled Workforce', desc: 'Trained professionals for every project' },
  { icon: Gem, title: 'Quality Materials', desc: 'Premium certified materials only' },
  { icon: BadgeCheck, title: 'Transparent Pricing', desc: 'No hidden costs, clear quotations' },
  { icon: Truck, title: 'Reliable Delivery', desc: 'On-time project completion guaranteed' },
  { icon: Droplets, title: 'Waterproofing Specialists', desc: 'Dedicated experts for leak solutions' },
  { icon: ClipboardList, title: 'End-to-End Management', desc: 'Complete project oversight from start to finish' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-green/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            Why Laxmi
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Why Choose{' '}
            <span className="green-gradient-text">Laxmi Building Constructions</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Trusted by thousands across Delhi NCR for over four decades. Here is why clients keep choosing us.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-brand-green/30 premium-shadow hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center mb-5 group-hover:bg-brand-green transition-colors duration-300">
                <reason.icon size={26} className="text-brand-green group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{reason.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
