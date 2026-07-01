import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { rsvpSettings } from '../data/wedding';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { cn } from '../lib/utils';

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email'),
  attendance: z.enum(['Joyfully Accept', 'Regretfully Decline']),
  guests: z.number().min(1).max(rsvpSettings.maxGuests),
  meal: z.string().optional(),
  message: z.string().max(500).optional(),
});

type FormData = z.infer<typeof schema>;

export function RSVP() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      attendance: 'Joyfully Accept',
      guests: 1,
    },
  });

  const attendance = watch('attendance');

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="relative py-24 md:py-36 px-6" aria-labelledby="rsvp-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(45,27,61,0.8) 0%, transparent 60%)',
        }}
      />

      <div className="relative mx-auto max-w-xl">
        <SectionHeading
          eyebrow="Your Presence"
          title="Kindly Respond"
          subtitle={`Please RSVP by ${rsvpSettings.deadline}. We cannot wait to celebrate with you.`}
        />

        <GlassCard hover={false}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-champagne-blush/40 bg-champagne-blush/10">
                  <Check className="text-champagne-blush" size={28} />
                </div>
                <h3 className="font-serif text-2xl text-ivory mb-2">Thank You</h3>
                <p className="text-silver-mist/80 text-sm font-sans">
                  Your response has been received with love. We will be in touch soon.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
              >
                <h3 id="rsvp-heading" className="sr-only">
                  RSVP Form
                </h3>

                <Field label="Full Name" error={errors.name?.message}>
                  <input
                    {...register('name')}
                    className={inputClass}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </Field>

                <Field label="Email" error={errors.email?.message}>
                  <input
                    {...register('email')}
                    type="email"
                    className={inputClass}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </Field>

                <fieldset>
                  <legend className="text-xs uppercase tracking-[0.2em] text-champagne-blush/70 mb-3">
                    Will you attend?
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {rsvpSettings.attendanceOptions.map((opt) => (
                      <label
                        key={opt}
                        className={cn(
                          'cursor-pointer rounded-xl border px-4 py-3 text-center text-sm transition-all',
                          attendance === opt
                            ? 'border-champagne-blush/50 bg-champagne-blush/10 text-champagne-blush'
                            : 'border-white/10 text-silver-mist/70 hover:border-white/20'
                        )}
                      >
                        <input
                          type="radio"
                          value={opt}
                          {...register('attendance')}
                          className="sr-only"
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {attendance === 'Joyfully Accept' && (
                  <>
                    <Field label="Number of Guests" error={errors.guests?.message}>
                      <select
                        {...register('guests', { valueAsNumber: true })}
                        className={inputClass}
                      >
                        {Array.from({ length: rsvpSettings.maxGuests }, (_, i) => (
                          <option key={i + 1} value={i + 1} className="bg-midnight-navy">
                            {i + 1}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field label="Meal Preference" error={errors.meal?.message}>
                      <select {...register('meal')} className={inputClass} defaultValue="">
                        <option value="" disabled className="bg-midnight-navy">
                          Select a meal
                        </option>
                        {rsvpSettings.mealOptions.map((m) => (
                          <option key={m} value={m} className="bg-midnight-navy">
                            {m}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </>
                )}

                <Field label="Message (optional)" error={errors.message?.message}>
                  <textarea
                    {...register('message')}
                    rows={3}
                    className={cn(inputClass, 'resize-none')}
                    placeholder="A note for the couple..."
                  />
                </Field>

                <MagneticButton type="submit" className="w-full !py-4">
                  {isSubmitting ? 'Sending...' : 'Send Response'}
                </MagneticButton>
              </motion.form>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </section>
  );
}

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-ivory placeholder:text-silver-mist/40 outline-none transition-colors focus:border-champagne-blush/40 focus:bg-white/[0.06]';

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-champagne-blush/70">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-300/80" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
