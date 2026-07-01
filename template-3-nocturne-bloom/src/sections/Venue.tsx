import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';
import { venue } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { MagneticButton } from '../components/MagneticButton';

export function Venue() {
  return (
    <section id="venue" className="relative py-24 md:py-36 px-6" aria-labelledby="venue-heading">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Setting"
          title={venue.name}
          subtitle="Where architecture becomes emotion — transparent walls, warm glow, endless sky."
        />

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative overflow-hidden rounded-2xl aspect-[16/10] border border-white/10 shadow-2xl"
          >
            <img
              src={venue.image}
              alt={venue.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/50 to-transparent" />
          </motion.div>

          <div>
            <h3 id="venue-heading" className="sr-only">
              Venue details
            </h3>
            <p className="text-silver-mist/80 leading-relaxed font-sans text-base md:text-lg mb-6">
              {venue.description}
            </p>
            <p className="flex items-start gap-2 text-champagne-blush/90 text-sm mb-8">
              <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              {venue.address}
            </p>

            <ul className="flex flex-wrap gap-2 mb-8" aria-label="Amenities">
              {venue.amenities.map((a) => (
                <li
                  key={a}
                  className="text-[11px] uppercase tracking-[0.15em] text-silver-mist/70 border border-white/10 rounded-full px-3 py-1.5 bg-white/[0.03]"
                >
                  {a}
                </li>
              ))}
            </ul>

            <MagneticButton href={venue.mapUrl} ariaLabel="Open venue in maps">
              View on Map <ExternalLink size={14} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
