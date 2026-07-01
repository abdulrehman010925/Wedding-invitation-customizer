import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { couple, wedding } from '../data/wedding';

interface EnvelopeIntroProps {
  onComplete: () => void;
}

export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const [phase, setPhase] = useState<'idle' | 'melting' | 'opening' | 'done'>('idle');

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('melting');
    setTimeout(() => setPhase('opening'), 900);
    setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2400);
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0, filter: 'blur(20px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              'radial-gradient(ellipse at 50% 30%, #2D1B3D 0%, #0B1026 55%, #050710 100%)',
          }}
        >
          {/* Ambient orbs */}
          <div
            aria-hidden="true"
            className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
            style={{
              background: 'radial-gradient(circle, rgba(155,123,143,0.4), transparent 70%)',
              top: '10%',
              left: '20%',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(232,213,196,0.3), transparent 70%)',
              bottom: '10%',
              right: '15%',
            }}
          />

          <div className="relative flex flex-col items-center gap-10 px-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xs uppercase tracking-[0.4em] text-champagne-blush/70"
            >
              You are invited
            </motion.p>

            {/* Envelope */}
            <motion.button
              type="button"
              onClick={handleOpen}
              aria-label="Open invitation envelope"
              className="relative w-[280px] h-[180px] sm:w-[340px] sm:h-[220px] cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-blush rounded-sm"
              whileHover={phase === 'idle' ? { scale: 1.02 } : undefined}
              whileTap={phase === 'idle' ? { scale: 0.98 } : undefined}
            >
              {/* Envelope body */}
              <div
                className="absolute inset-0 rounded-sm shadow-2xl"
                style={{
                  background: 'linear-gradient(145deg, #F7F3EE 0%, #E8D5C4 50%, #D4C0AE 100%)',
                  boxShadow:
                    '0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.6)',
                }}
              />

              {/* Flap */}
              <motion.div
                className="absolute left-0 right-0 top-0 origin-top"
                style={{
                  height: '55%',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  background: 'linear-gradient(180deg, #EDE6DC 0%, #D9C8B4 100%)',
                  zIndex: 2,
                }}
                animate={
                  phase === 'opening'
                    ? { rotateX: 180, opacity: 0.3 }
                    : { rotateX: 0 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Invitation card peeking */}
              <motion.div
                className="absolute left-[8%] right-[8%] bottom-[12%] top-[20%] rounded-sm z-[1] flex flex-col items-center justify-center"
                style={{
                  background: 'linear-gradient(180deg, #0B1026 0%, #2D1B3D 100%)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                }}
                animate={
                  phase === 'opening'
                    ? { y: -90, scale: 1.05 }
                    : { y: 0 }
                }
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="font-script text-2xl sm:text-3xl text-champagne-blush">
                  {couple.partner1.name} & {couple.partner2.name}
                </span>
                <span className="mt-2 text-[10px] uppercase tracking-[0.3em] text-silver-mist/70">
                  {wedding.dateDisplay}
                </span>
              </motion.div>

              {/* Wax seal */}
              <motion.div
                className="absolute left-1/2 top-[42%] z-10 -translate-x-1/2 -translate-y-1/2"
                animate={
                  phase === 'melting' || phase === 'opening'
                    ? {
                        scaleY: [1, 1.2, 0.3],
                        scaleX: [1, 1.1, 1.4],
                        y: [0, 10, 40],
                        opacity: [1, 0.8, 0],
                        borderRadius: ['50%', '45%', '40%'],
                      }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.9, ease: 'easeIn' }}
              >
                <div
                  className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, #C45C5C 0%, #8B2E2E 50%, #5C1A1A 100%)',
                    boxShadow:
                      '0 4px 16px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.2)',
                  }}
                >
                  <span className="font-script text-lg text-champagne-blush/90 drop-shadow">
                    {couple.monogram.charAt(0)}
                    {couple.monogram.charAt(couple.monogram.length - 1)}
                  </span>
                  {/* Melt drip */}
                  {(phase === 'melting' || phase === 'opening') && (
                    <motion.div
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3 rounded-b-full"
                      style={{
                        background: 'linear-gradient(180deg, #8B2E2E, #5C1A1A)',
                      }}
                      initial={{ height: 0 }}
                      animate={{ height: 24, opacity: [1, 0] }}
                      transition={{ duration: 0.8 }}
                    />
                  )}
                </div>
              </motion.div>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'idle' ? 1 : 0 }}
              className="text-sm text-silver-mist/60 tracking-wide"
            >
              Tap the seal to open
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
