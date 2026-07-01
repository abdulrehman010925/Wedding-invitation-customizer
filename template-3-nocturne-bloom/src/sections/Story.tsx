import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { storyChapters } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';

export function Story() {
  return (
    <section id="story" className="relative py-24 md:py-36 px-6" aria-labelledby="story-heading">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our Journey"
          title="A Love Written in Light"
          subtitle="Three chapters of a story still being written — with you as our witnesses."
        />

        <div className="space-y-28 md:space-y-40">
          {storyChapters.map((chapter, i) => (
            <StoryChapter key={chapter.id} chapter={chapter} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryChapter({
  chapter,
  index,
}: {
  chapter: (typeof storyChapters)[0];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const textY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const reverse = index % 2 === 1;

  return (
    <article
      ref={ref}
      className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
        reverse ? 'md:[direction:rtl]' : ''
      }`}
    >
      <motion.div
        style={{ y: imageY }}
        className={`relative overflow-hidden rounded-2xl aspect-[4/3] md:aspect-[5/4] border border-white/10 shadow-2xl ${
          reverse ? 'md:[direction:ltr]' : ''
        }`}
      >
        <img
          src={chapter.image}
          alt={chapter.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-midnight-navy/40 via-transparent to-deep-plum/20" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className={reverse ? 'md:[direction:ltr]' : ''}
      >
        <p className="text-xs uppercase tracking-[0.35em] text-mauve mb-3">{chapter.subtitle}</p>
        <h3
          id={index === 0 ? 'story-heading' : undefined}
          className="font-serif text-3xl md:text-4xl text-ivory mb-5"
        >
          {chapter.title}
        </h3>
        <p className="text-silver-mist/80 leading-relaxed text-base md:text-lg font-sans">
          {chapter.body}
        </p>
        <div className="mt-6 h-px w-16 bg-champagne-blush/40" />
      </motion.div>
    </article>
  );
}
