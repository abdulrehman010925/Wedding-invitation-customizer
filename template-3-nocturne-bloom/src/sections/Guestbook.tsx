import { useState } from 'react';
import { motion } from 'framer-motion';
import { guestbookMessages } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { formatDate } from '../lib/utils';

export function Guestbook() {
  const [messages, setMessages] = useState(guestbookMessages);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setMessages((prev) => [
      {
        name: name.trim(),
        message: message.trim(),
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setName('');
    setMessage('');
  };

  return (
    <section
      id="guestbook"
      className="relative py-24 md:py-36 px-6"
      aria-labelledby="guestbook-heading"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Well Wishes"
          title="Leave a Trace of Light"
          subtitle="Share a note for Elena & Julian — words that will bloom long after the evening fades."
        />

        <GlassCard hover={false} className="mb-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 id="guestbook-heading" className="sr-only">
              Guestbook form
            </h3>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-champagne-blush/70">
                Your Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ivory placeholder:text-silver-mist/40 outline-none focus:border-champagne-blush/40"
                placeholder="Name"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-champagne-blush/70">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ivory placeholder:text-silver-mist/40 outline-none focus:border-champagne-blush/40"
                placeholder="Your wishes..."
                required
              />
            </div>
            <MagneticButton type="submit">Sign Guestbook</MagneticButton>
          </form>
        </GlassCard>

        <ul className="space-y-4" aria-label="Guestbook messages">
          {messages.map((m, i) => (
            <motion.li
              key={`${m.name}-${m.date}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.05, 0.3) }}
            >
              <GlassCard delay={0} hover={false} className="!p-5">
                <p className="text-silver-mist/85 text-sm leading-relaxed font-sans italic">
                  &ldquo;{m.message}&rdquo;
                </p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-champagne-blush/80 font-medium">{m.name}</span>
                  <time className="text-silver-mist/50">{formatDate(m.date)}</time>
                </div>
              </GlassCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
