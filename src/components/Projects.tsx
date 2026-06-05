import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';

const categories = ['All', 'Waterproofing', 'Renovation', 'Commercial', 'Residential', 'Rehabilitation'];

const projects = [
  {
    title: 'Terrace Waterproofing Project',
    category: 'Waterproofing',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
    location: 'South Delhi',
    desc: 'Complete terrace waterproofing solution for a residential complex.',
  },
  {
    title: 'Commercial Building Renovation',
    category: 'Renovation',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    location: 'Connaught Place',
    desc: 'Full-scale renovation of a commercial office building.',
  },
  {
    title: 'Industrial Warehouse Construction',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    location: 'Noida',
    desc: 'Turnkey construction of a 50,000 sq ft industrial warehouse.',
  },
  {
    title: 'Luxury Villa Construction',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    location: 'Gurgaon',
    desc: 'Premium residential villa with modern architecture.',
  },
  {
    title: 'Basement Waterproofing',
    category: 'Waterproofing',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    location: 'East Delhi',
    desc: 'Advanced basement waterproofing with long-term protection.',
  },
  {
    title: 'Structural Rehabilitation',
    category: 'Rehabilitation',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    location: 'Central Delhi',
    desc: 'Complete structural repair and strengthening of an old building.',
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Featured{' '}
            <span className="green-gradient-text">Projects</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Real projects delivered with excellence across Delhi NCR since 1984.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-brand-green text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative rounded-2xl overflow-hidden premium-shadow cursor-pointer"
                onClick={() => setSelectedProject(i)}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-brand-green/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                      <Maximize2 size={24} className="text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="inline-block bg-brand-gold text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-white font-bold text-lg mb-1">{project.title}</h3>
                    <p className="text-white/80 text-sm">{project.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject !== null && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-64 md:h-80">
                  <img
                    src={filtered[selectedProject].image}
                    alt={filtered[selectedProject].title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ArrowLeft size={20} className="text-gray-800" />
                  </button>
                </div>
                <div className="p-6 md:p-8">
                  <span className="inline-block bg-brand-green/10 text-brand-green text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {filtered[selectedProject].category}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 font-[Playfair_Display]">
                    {filtered[selectedProject].title}
                  </h3>
                  <p className="text-brand-gold font-semibold text-sm mb-4">
                    {filtered[selectedProject].location}
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {filtered[selectedProject].desc}
                  </p>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-brand-green-dark transition-all"
                  >
                    Discuss Similar Project <ArrowRight size={16} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
