import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'How long have you been in business?',
    a: 'Laxmi Building Constructions has been serving Delhi since 1984. With over 42 years of experience, we are one of the most trusted construction companies in Delhi NCR.',
  },
  {
    q: 'Do you provide waterproofing services?',
    a: 'Yes, waterproofing is one of our core specialties. We offer terrace waterproofing, roof waterproofing, basement waterproofing, bathroom waterproofing, and wall leakage treatment across Delhi NCR.',
  },
  {
    q: 'Do you handle complete construction projects?',
    a: 'Absolutely. We handle complete construction projects including new construction, turnkey projects, and site management for residential, commercial, and industrial properties.',
  },
  {
    q: 'Do you provide renovation services?',
    a: 'Yes, we offer comprehensive renovation services including complete renovation, structural upgrades, interior improvements, painting, false ceiling work, and tile installation.',
  },
  {
    q: 'Do you offer site inspections?',
    a: 'Yes, we provide free site inspections. Our experts will visit your property, assess the requirements, and provide a detailed quotation with no obligation.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve all areas of Delhi NCR including South Delhi, North Delhi, East Delhi, West Delhi, Central Delhi, Noida, Gurgaon, Ghaziabad, and Faridabad.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-brand-gray relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Frequently Asked{' '}
            <span className="green-gradient-text">Questions</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Everything you need to know about Laxmi Building Constructions.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-gray-50/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle size={20} className="text-brand-green flex-shrink-0" />
                  <span className="font-semibold text-gray-900 text-sm md:text-base">{faq.q}</span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 md:px-6 pb-5 md:pb-6 pl-12 md:pl-14">
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
