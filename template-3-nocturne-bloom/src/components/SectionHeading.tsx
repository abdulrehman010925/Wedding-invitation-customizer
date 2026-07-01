import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  script?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  script = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-champagne-blush/70">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'text-4xl md:text-5xl lg:text-6xl text-ivory leading-tight',
          script ? 'font-script font-normal' : 'font-serif'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-silver-mist/80 font-sans leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          'mt-6 h-px w-24 bg-gradient-to-r from-transparent via-champagne-blush/50 to-transparent',
          align === 'center' ? 'mx-auto' : ''
        )}
      />
    </motion.div>
  );
}
