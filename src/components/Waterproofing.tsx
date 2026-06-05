import { motion } from 'framer-motion';
import { Droplets, Shield, Wrench, Clock, CheckCircle, TrendingUp } from 'lucide-react';

const solutions = [
  { icon: Droplets, title: 'Terrace Leakage Solutions', desc: 'Complete terrace waterproofing with advanced membrane systems' },
  { icon: Shield, title: 'Basement Waterproofing', desc: 'Underground protection from water ingress and dampness' },
  { icon: Wrench, title: 'Water Seepage Treatment', desc: 'Expert diagnosis and treatment of wall and floor seepage' },
  { icon: Clock, title: 'Crack Repair', desc: 'Structural crack sealing with epoxy and polyurethane injection' },
  { icon: CheckCircle, title: 'Damp Proofing', desc: 'Long-term damp protection for walls and foundations' },
  { icon: TrendingUp, title: 'Long-Term Protection', desc: 'Warranty-backed waterproofing systems for lasting results' },
];

const stats = [
  { value: '500+', label: 'Waterproofing Projects' },
  { value: '98%', label: 'Success Rate' },
  { value: '10+', label: 'Years Warranty' },
  { value: '42+', label: 'Years Experience' },
];

export default function Waterproofing() {
  return (
    <section className="py-20 md:py-28 bg-brand-green relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-brand-gold text-sm font-semibold tracking-widest uppercase mb-3">
                Our Specialty
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-[Playfair_Display]">
                Delhi's Trusted{' '}
                <span className="text-brand-gold">Waterproofing Experts</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8">
                With 42+ years of experience, Laxmi Building Constructions is Delhi's most trusted name in waterproofing solutions. From terrace leaks to basement seepage, we deliver lasting protection.
              </p>
            </motion.div>

            {/* Solutions Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {solutions.map((solution, i) => (
                <motion.div
                  key={i}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/15 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <solution.icon size={24} className="text-brand-gold mb-3" />
                  <h3 className="text-white font-bold text-sm mb-1">{solution.title}</h3>
                  <p className="text-white/60 text-xs">{solution.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Stats & Image */}
          <div>
            <motion.div
              className="relative rounded-3xl overflow-hidden mb-8"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80"
                alt="Waterproofing work"
                className="w-full h-72 md:h-96 object-cover rounded-3xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/80 to-transparent rounded-3xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-brand-gold text-sm font-semibold mb-1">Serving Delhi Since 1984</p>
                <p className="text-white font-bold text-xl">42+ Years of Waterproofing Excellence</p>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-brand-gold font-[Playfair_Display]">{stat.value}</p>
                  <p className="text-white/70 text-xs mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
