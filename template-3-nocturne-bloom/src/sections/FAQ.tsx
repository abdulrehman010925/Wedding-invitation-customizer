import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { cn } from '../lib/utils';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-36 px-6" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          eyebrow="Details"
          title="Questions, Answered"
          subtitle="Everything you need to know for a seamless, luminous evening."
        />

        <div className="space-y-3" role="list">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.question}
                role="listitem"
                className={cn(
                  'rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden transition-colors',
                  isOpen && 'border-champagne-blush/25 bg-white/[0.05]'
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={i === 0 ? 'faq-heading' : `faq-btn-${i}`}
                >
                  <span className="font-serif text-lg text-ivory">{faq.question}</span>
                  <span className="shrink-0 text-champagne-blush">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={i === 0 ? 'faq-heading' : `faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm text-silver-mist/75 leading-relaxed font-sans">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
