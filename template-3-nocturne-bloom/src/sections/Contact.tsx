import { Mail, Phone, User } from 'lucide-react';
import { contact } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-36 px-6" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Get in Touch"
          title="We Are Here"
          subtitle="Questions about the evening? Our wedding concierge is delighted to assist."
        />

        <GlassCard className="text-center" hover={false}>
          <h3 id="contact-heading" className="sr-only">
            Contact information
          </h3>
          <ul className="space-y-5">
            <li className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-silver-mist/85">
              <User size={16} className="text-champagne-blush" aria-hidden="true" />
              <span className="text-sm font-sans">{contact.coordinator}</span>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-champagne-blush hover:text-ivory transition-colors text-sm"
              >
                <Mail size={16} aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${contact.phone.replace(/\D/g, '')}`}
                className="inline-flex items-center gap-2 text-silver-mist/80 hover:text-champagne-blush transition-colors text-sm"
              >
                <Phone size={16} aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
          </ul>
        </GlassCard>
      </div>
    </section>
  );
}
