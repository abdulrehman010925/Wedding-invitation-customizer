import { Plane, Home, Heart } from 'lucide-react';
import { gifts } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';

const icons = {
  plane: Plane,
  home: Home,
  heart: Heart,
};

export function Gifts() {
  return (
    <section id="gifts" className="relative py-24 md:py-36 px-6" aria-labelledby="gifts-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Registry"
          title="Gifts of Grace"
          subtitle="Your presence is the greatest gift. Should you wish to honor us further, here are a few ways."
        />

        <div className="grid sm:grid-cols-3 gap-6">
          {gifts.map((gift, i) => {
            const Icon = icons[gift.icon];
            return (
              <GlassCard key={gift.title} delay={i * 0.1} className="text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-champagne-blush/25 bg-champagne-blush/10">
                  <Icon size={20} className="text-champagne-blush" aria-hidden="true" />
                </div>
                <h3
                  id={i === 0 ? 'gifts-heading' : undefined}
                  className="font-serif text-xl text-ivory mb-2"
                >
                  {gift.title}
                </h3>
                <p className="text-sm text-silver-mist/70 font-sans mb-5 leading-relaxed">
                  {gift.description}
                </p>
                <a
                  href={gift.link}
                  className="text-xs uppercase tracking-[0.2em] text-champagne-blush hover:text-ivory transition-colors"
                >
                  Learn More →
                </a>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
