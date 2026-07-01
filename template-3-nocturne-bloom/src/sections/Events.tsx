import { Clock, MapPin } from 'lucide-react';
import { events } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';

export function Events() {
  return (
    <section id="events" className="relative py-24 md:py-36 px-6" aria-labelledby="events-heading">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Evening"
          title="Celebrate With Us"
          subtitle="An evening composed in chapters — from vows to the last song."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {events.map((event, i) => (
            <GlassCard key={event.id} delay={i * 0.1}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3
                  id={i === 0 ? 'events-heading' : undefined}
                  className="font-serif text-2xl text-ivory"
                >
                  {event.title}
                </h3>
                <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-champagne-blush/70 border border-champagne-blush/20 rounded-full px-3 py-1">
                  {event.attire}
                </span>
              </div>
              <p className="text-silver-mist/75 text-sm leading-relaxed mb-5 font-sans">
                {event.description}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-champagne-blush/80">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} aria-hidden="true" />
                  {event.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} aria-hidden="true" />
                  {event.location}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
