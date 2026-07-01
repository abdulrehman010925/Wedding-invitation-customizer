import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, lazy, Suspense } from 'react';
import { ChevronDown } from 'lucide-react';
import { couple, wedding } from '../data/wedding';
import { Particles } from '../components/Particles';
import { MagneticButton } from '../components/MagneticButton';

const Scene3D = lazy(() =>
  import('../components/Scene3D').then((m) => ({ default: m.Scene3D }))
);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        <img
          src={couple.heroBg}
          alt=""
          className="h-full w-full object-cover opacity-50"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-navy/70 via-deep-plum/50 to-midnight-navy" />
      </motion.div>

      <Particles count={50} />
      <Suspense fallback={null}>
        <Scene3D className="opacity-60" />
      </Suspense>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xs uppercase tracking-[0.45em] text-champagne-blush/80 mb-6"
        >
          {wedding.dateDisplay} · {wedding.city}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-ivory leading-none"
        >
          {couple.partner1.name}
          <span className="block font-serif text-2xl sm:text-3xl md:text-4xl text-champagne-blush/80 my-3 tracking-[0.3em] uppercase font-light">
            &
          </span>
          {couple.partner2.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 max-w-lg text-silver-mist/80 text-base md:text-lg font-sans leading-relaxed"
        >
          {wedding.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <MagneticButton href="#rsvp" className="group">
            Kindly RSVP
          </MagneticButton>
          <MagneticButton
            href="#story"
            className="!bg-transparent !text-silver-mist border-white/15 hover:!bg-white/5"
          >
            Our Story
          </MagneticButton>
        </motion.div>

        {/* Couple portrait floating card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-14 relative w-full max-w-md aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40"
        >
          <img
            src={couple.heroImage}
            alt={`${couple.partner1.name} and ${couple.partner2.name}`}
            className="h-full w-full object-cover object-top"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/60 to-transparent" />
        </motion.div>
      </motion.div>

      <motion.a
        href="#story"
        aria-label="Scroll to story"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-champagne-blush/60 hover:text-champagne-blush transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
