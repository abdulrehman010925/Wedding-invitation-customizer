import { motion } from 'framer-motion';
import { couple } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';

export function Couple() {
  const partners = [couple.partner1, couple.partner2];

  return (
    <section id="couple" className="relative py-24 md:py-36 px-6" aria-labelledby="couple-heading">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(155,123,143,0.5), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="The Couple"
          title="Two Souls, One Orbit"
          subtitle="A modern romance written in champagne light and midnight blue."
        />

        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {partners.map((p, i) => (
            <GlassCard key={p.name} delay={i * 0.15} className="overflow-hidden !p-0">
              <div className="relative aspect-[3/4] overflow-hidden">
                <motion.img
                  src={p.image}
                  alt={p.fullName}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy via-midnight-navy/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <p className="text-xs uppercase tracking-[0.3em] text-champagne-blush/70 mb-2">
                    {p.role}
                  </p>
                  <h3
                    id={i === 0 ? 'couple-heading' : undefined}
                    className="font-script text-4xl md:text-5xl text-ivory"
                  >
                    {p.fullName}
                  </h3>
                  <p className="mt-3 text-sm text-silver-mist/80 leading-relaxed font-sans">
                    {p.bio}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center font-script text-3xl text-champagne-blush/80"
        >
          {couple.monogram}
        </motion.p>
      </div>
    </section>
  );
}
