import { motion } from 'framer-motion';
import { Droplets, Wrench, Building, Paintbrush, Home, Grid3X3, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Droplets,
    title: 'Waterproofing Solutions',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80',
    items: ['Terrace Waterproofing', 'Roof Waterproofing', 'Basement Waterproofing', 'Bathroom Waterproofing', 'Wall Leakage Treatment'],
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200',
  },
  {
    icon: Wrench,
    title: 'Concrete Repair & Rehabilitation',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    items: ['Structural Repair', 'RCC Rehabilitation', 'Crack Repair', 'Building Strengthening'],
    color: 'bg-amber-50',
    iconColor: 'text-amber-600',
    borderColor: 'border-amber-200',
  },
  {
    icon: Building,
    title: 'Civil Contracting',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80',
    items: ['Residential Projects', 'Commercial Projects', 'Industrial Projects'],
    color: 'bg-green-50',
    iconColor: 'text-green-600',
    borderColor: 'border-green-200',
  },
  {
    icon: Home,
    title: 'Building Construction',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
    items: ['New Construction', 'Turnkey Projects', 'Site Management'],
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
    borderColor: 'border-purple-200',
  },
  {
    icon: Grid3X3,
    title: 'Renovation Services',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80',
    items: ['Complete Renovation', 'Structural Upgrades', 'Interior Improvements'],
    color: 'bg-rose-50',
    iconColor: 'text-rose-600',
    borderColor: 'border-rose-200',
  },
  {
    icon: Paintbrush,
    title: 'Painting Services',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&q=80',
    items: ['Interior Painting', 'Exterior Painting', 'Waterproof Paint Systems'],
    color: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    borderColor: 'border-cyan-200',
  },
];

const additionalServices = [
  'False Ceiling Work',
  'Tile Installation',
  'Farmhouse Construction',
  'Interior Design',
  'Plumbing Solutions',
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Our Premium{' '}
            <span className="green-gradient-text">Services</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Comprehensive construction and waterproofing solutions backed by 42+ years of expertise across Delhi NCR.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="service-card bg-white rounded-2xl overflow-hidden border border-gray-100 premium-shadow group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className={`w-10 h-10 rounded-lg ${service.color} flex items-center justify-center`}>
                    <service.icon size={20} className={service.iconColor} />
                  </div>
                  <h3 className="text-white font-bold text-lg">{service.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <ul className="space-y-2.5">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-700 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-brand-green text-sm font-semibold mt-4 hover:gap-2 transition-all"
                >
                  Get Quote <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          className="mt-12 bg-brand-gray rounded-2xl p-6 md:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Additional Services
          </h3>
          <div className="flex flex-wrap gap-3">
            {additionalServices.map((item, i) => (
              <span
                key={i}
                className="bg-white border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm hover:border-brand-green hover:text-brand-green transition-colors cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
