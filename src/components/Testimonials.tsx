import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Homeowner, South Delhi',
    text: 'Laxmi Building Constructions handled our terrace waterproofing with exceptional professionalism. After 42 years in business, their expertise truly shows. No leaks even after two monsoons!',
    rating: 5,
  },
  {
    name: 'Priya Malhotra',
    role: 'Property Manager, Gurgaon',
    text: 'We have worked with many contractors, but Laxmi stands apart. Their transparent pricing and on-time delivery made our commercial renovation project a complete success.',
    rating: 5,
  },
  {
    name: 'Amit Gupta',
    role: 'Business Owner, Noida',
    text: 'The team at Laxmi Building Constructions delivered our warehouse construction project ahead of schedule. Their 42+ years of experience is evident in every detail. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Sunita Verma',
    role: 'Resident, East Delhi',
    text: 'We chose Laxmi for our home renovation and it was the best decision. Quality materials, skilled workers, and excellent project management. They truly live up to their reputation.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Architect, Central Delhi',
    text: 'As an architect, I have high standards for construction partners. Laxmi Building Constructions consistently meets and exceeds expectations. Their structural rehabilitation work is outstanding.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 md:py-28 bg-brand-gray relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent" />
      <div className="absolute top-20 right-20 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            Client Stories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            What Our Clients{' '}
            <span className="green-gradient-text">Say</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Trusted by homeowners and businesses across Delhi NCR since 1984.
          </p>
        </motion.div>

        {/* Testimonial Card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 md:p-12 premium-shadow-lg"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-brand-green/10 flex items-center justify-center mb-6">
                  <Quote size={28} className="text-brand-green" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} size={20} className="text-brand-gold fill-brand-gold" />
                  ))}
                </div>

                <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 max-w-3xl italic">
                  "{testimonials[current].text}"
                </p>

                <div>
                  <h4 className="text-gray-900 font-bold text-lg">{testimonials[current].name}</h4>
                  <p className="text-brand-green text-sm font-medium">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-brand-green hover:text-white hover:border-brand-green transition-all shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-brand-green w-8' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-brand-green hover:text-white hover:border-brand-green transition-all shadow-sm"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
