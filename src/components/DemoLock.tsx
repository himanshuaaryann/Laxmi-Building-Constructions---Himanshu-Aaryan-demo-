import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ExternalLink } from 'lucide-react';

export default function DemoLock({ isLocked }: { isLocked: boolean }) {
  return (
    <AnimatePresence>
      {isLocked && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Backdrop blur */}
          <motion.div
            className="absolute inset-0 bg-white/60 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />

          {/* Glassmorphism Card */}
          <motion.div
            className="relative demo-card-glass rounded-3xl p-8 md:p-12 max-w-md w-full text-center"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          >
            {/* Lock Icon */}
            <motion.div
              className="w-20 h-20 rounded-full bg-brand-green/10 flex items-center justify-center mx-auto mb-6"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Lock size={32} className="text-brand-green" />
            </motion.div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 font-[Playfair_Display]">
              DEMO VERSION
            </h3>

            <p className="text-brand-green font-semibold text-lg mb-2">
              Unlock The Full Site
            </p>

            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              This is a preview version of the website.
            </p>

            <a
              href="https://wa.me/918725838779?text=Hello%20Himanshu,%0A%0AI%20just%20viewed%20the%20Laxmi%20Building%20Constructions%20website%20demo.%0A%0AI%20really%20like%20the%20website%20and%20would%20like%20something%20similar%20for%20my%20business.%0A%0APlease%20share%20details.%0A%0AThank%20you."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-brand-green-dark transition-all hover:shadow-xl w-full"
            >
              <ExternalLink size={16} />
              Unlock Full Site
            </a>

            <p className="text-gray-400 text-xs mt-6">
              Powered by Himanshu
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
