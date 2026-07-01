import { motion } from 'framer-motion';
import { timeline } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';

export function Timeline() {
  return (
    <section
      id="timeline"
      className="relative py-24 md:py-36 px-6 overflow-hidden"
      aria-labelledby="timeline-heading"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Schedule"
          title="The Night Unfolds"
          subtitle="A gentle cadence from golden hour to midnight bloom."
        />

        <ol className="relative border-l border-champagne-blush/20 ml-3 md:ml-6 space-y-10">
          {timeline.map((item, i) => (
            <motion.li
              key={item.time}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative pl-8 md:pl-12"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-champagne-blush shadow-[0_0_12px_rgba(232,213,196,0.6)]"
              />
              <time className="text-xs uppercase tracking-[0.25em] text-mauve">
                {item.time}
              </time>
              <h3
                id={i === 0 ? 'timeline-heading' : undefined}
                className="mt-1 font-serif text-xl md:text-2xl text-ivory"
              >
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-silver-mist/70 font-sans">{item.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
