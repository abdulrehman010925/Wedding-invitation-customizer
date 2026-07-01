import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { couple, navLinks } from '../data/wedding';
import { cn } from '../lib/utils';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'py-3' : 'py-5'
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between px-5 md:px-8',
            'rounded-full border transition-all duration-500',
            scrolled
              ? 'mx-4 md:mx-auto border-white/10 bg-midnight-navy/70 backdrop-blur-2xl shadow-2xl shadow-black/30 py-3 px-5 md:px-8'
              : 'border-transparent bg-transparent'
          )}
        >
          <a
            href="#top"
            className="font-script text-2xl text-champagne-blush hover:text-ivory transition-colors"
            aria-label="Back to top"
          >
            {couple.monogram}
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs uppercase tracking-[0.22em] text-silver-mist/80 hover:text-champagne-blush transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#rsvp"
            className="hidden lg:inline-flex text-xs uppercase tracking-[0.22em] text-midnight-navy bg-champagne-blush/90 hover:bg-champagne-blush px-5 py-2.5 rounded-full transition-colors"
          >
            RSVP
          </a>

          <button
            type="button"
            className="lg:hidden text-champagne-blush p-2"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={22} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-midnight-navy/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex justify-between items-center p-6">
              <span className="font-script text-2xl text-champagne-blush">{couple.monogram}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-champagne-blush p-2"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-col items-center gap-8 mt-16">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-serif text-3xl text-ivory hover:text-champagne-blush transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
