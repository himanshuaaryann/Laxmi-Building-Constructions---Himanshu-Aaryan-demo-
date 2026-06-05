import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const comparisons = [
  { feature: 'Years in Business', laxmi: '42+ Years', other: 'Often Under 10 Years', laxmiWin: true },
  { feature: 'Waterproofing Expertise', laxmi: 'Dedicated Specialists', other: 'General Contractors', laxmiWin: true },
  { feature: 'Project Management', laxmi: 'Complete End-to-End', other: 'Limited Oversight', laxmiWin: true },
  { feature: 'Material Quality', laxmi: 'Premium Certified Materials', other: 'Varies by Contractor', laxmiWin: true },
  { feature: 'Pricing', laxmi: 'Transparent Quotations', other: 'Hidden Costs Possible', laxmiWin: true },
  { feature: 'Delivery Timeline', laxmi: 'Structured & Reliable', other: 'Frequently Delayed', laxmiWin: true },
  { feature: 'After-Service Support', laxmi: 'Ongoing Assistance', other: 'Limited Support', laxmiWin: true },
  { feature: 'Delhi NCR Coverage', laxmi: 'Full Coverage', other: 'Select Locations', laxmiWin: true },
  { feature: 'Construction Experience', laxmi: 'Since 1984', other: 'Often New Businesses', laxmiWin: true },
  { feature: 'Client Trust', laxmi: 'Decades of Reputation', other: 'Still Building Reputation', laxmiWin: true },
];

export default function Comparison() {
  return (
    <section className="py-20 md:py-28 bg-brand-gray relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            The Laxmi Advantage
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Laxmi <span className="green-gradient-text">vs</span> Others
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            See why Laxmi Building Constructions stands apart from typical contractors in Delhi NCR.
          </p>
        </motion.div>

        <motion.div
          className="bg-white rounded-3xl overflow-hidden premium-shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-brand-green text-white p-4 md:p-5 font-semibold text-sm md:text-base">
            <div className="col-span-4 md:col-span-4">Feature</div>
            <div className="col-span-4 md:col-span-4 text-center">Laxmi (Since 1984)</div>
            <div className="col-span-4 md:col-span-4 text-center">Typical Contractors</div>
          </div>

          {/* Table Rows */}
          {comparisons.map((row, i) => (
            <motion.div
              key={i}
              className={`grid grid-cols-12 p-4 md:p-5 items-center text-sm md:text-base border-b border-gray-100 last:border-0 ${
                i % 2 === 0 ? 'bg-white' : 'bg-brand-gray/50'
              }`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div className="col-span-4 md:col-span-4 font-semibold text-gray-900">{row.feature}</div>
              <div className="col-span-4 md:col-span-4 text-center">
                <span className="inline-flex items-center gap-1.5 text-brand-green font-semibold bg-brand-green/10 px-3 py-1.5 rounded-full text-xs md:text-sm">
                  <Check size={14} className="flex-shrink-0" />
                  {row.laxmi}
                </span>
              </div>
              <div className="col-span-4 md:col-span-4 text-center">
                <span className="inline-flex items-center gap-1.5 text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full text-xs md:text-sm">
                  <X size={14} className="flex-shrink-0" />
                  {row.other}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
