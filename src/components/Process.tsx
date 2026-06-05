import { motion } from 'framer-motion';
import { MessageSquare, Search, FileText, Calculator, HardHat, ClipboardCheck, HandshakeIcon } from 'lucide-react';

const steps = [
  { icon: MessageSquare, title: 'Consultation', desc: 'Discuss your project requirements with our experts' },
  { icon: Search, title: 'Site Inspection', desc: 'Thorough on-site assessment and analysis' },
  { icon: FileText, title: 'Planning', desc: 'Detailed project planning and design' },
  { icon: Calculator, title: 'Cost Estimation', desc: 'Transparent and accurate quotation' },
  { icon: HardHat, title: 'Project Execution', desc: 'Professional execution by skilled team' },
  { icon: ClipboardCheck, title: 'Quality Inspection', desc: 'Rigorous quality checks at every stage' },
  { icon: HandshakeIcon, title: 'Project Delivery', desc: 'On-time handover with full documentation' },
];

export default function Process() {
  return (
    <section id="process" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-3">
            How We Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-[Playfair_Display]">
            Our Proven{' '}
            <span className="green-gradient-text">Process</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            A structured approach refined over 42+ years to deliver excellence every time.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line - desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 timeline-line -translate-x-1/2" />

          <div className="space-y-8 md:space-y-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  className={`relative md:flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  {/* Content */}
                  <div className={`md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'} mb-6 md:mb-0`}>
                    <div className={`bg-white rounded-2xl p-6 premium-shadow border border-gray-100 inline-block w-full md:max-w-sm ${isLeft ? 'md:ml-auto' : 'md:mr-auto'}`}>
                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                          <step.icon size={22} className="text-brand-green" />
                        </div>
                        <div>
                          <span className="text-brand-gold text-xs font-bold">Step {i + 1}</span>
                          <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm">{step.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand-green border-4 border-white shadow-lg items-center justify-center z-10">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>

                  {/* Spacer */}
                  <div className="md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
