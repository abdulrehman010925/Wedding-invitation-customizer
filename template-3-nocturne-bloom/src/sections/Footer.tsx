import { couple, wedding } from '../data/wedding';

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16 px-6" role="contentinfo">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-script text-4xl text-champagne-blush mb-3">{couple.monogram}</p>
        <p className="font-serif text-xl text-ivory mb-2">
          {couple.partner1.name} & {couple.partner2.name}
        </p>
        <p className="text-xs uppercase tracking-[0.3em] text-silver-mist/50 mb-8">
          {wedding.dateDisplay} · {wedding.location}
        </p>
        <p className="text-sm text-mauve/80 font-sans mb-6">{wedding.hashtag}</p>
        <div className="h-px w-20 mx-auto bg-gradient-to-r from-transparent via-champagne-blush/30 to-transparent mb-6" />
        <p className="text-[11px] uppercase tracking-[0.25em] text-silver-mist/40">
          Nocturne Bloom · A Luxury Wedding Invitation Template
        </p>
      </div>
    </footer>
  );
}
