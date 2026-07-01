import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { gallery } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { cn } from '../lib/utils';

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-24 md:py-36 px-6" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Moments"
          title="In Frames of Light"
          subtitle="A curated collection of quiet glances, golden hours, and everything in between."
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {gallery.map((item, i) => (
            <motion.button
              key={item.src + i}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className={cn(
                'group relative w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-blush',
                item.span === 'tall' && 'aspect-[3/4]',
                item.span === 'wide' && 'aspect-[4/3]',
                item.span === 'square' && 'aspect-square'
              )}
              aria-label={`View photo: ${item.alt}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-midnight-navy/0 group-hover:bg-midnight-navy/30 transition-colors duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-midnight-navy/90 backdrop-blur-xl p-4"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery lightbox"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 text-ivory p-2 hover:text-champagne-blush"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>
            <motion.img
              key={gallery[active].src}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={gallery[active].src}
              alt={gallery[active].alt}
              className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
