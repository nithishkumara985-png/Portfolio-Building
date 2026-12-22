import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface IntroPreloaderProps {
  onRevealStart: () => void;
}

const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function IntroPreloader({ onRevealStart }: IntroPreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      onRevealStart();
      setVisible(false);
      return;
    }

    const duration = 950;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic counter so it briskly climbs and settles cleanly at 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        // Trigger hero animation right as the curtain lifts for seamless handoff
        window.setTimeout(() => {
          onRevealStart();
          setVisible(false);
        }, 120);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion, onRevealStart]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: EASE_CURTAIN }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-[#111111] bg-dark-grid text-[#F1F0EC] flex flex-col justify-between p-6 sm:p-10 lg:p-14 pointer-events-auto"
        >
          {/* Top quiet header row */}
          <div className="flex items-center justify-between text-[11px] font-display uppercase tracking-[0.16em] text-[#F1F0EC]/55">
            <span>{PROFILE.name}</span>
            <span>{PROFILE.location}</span>
          </div>

          {/* Center oversized monogram */}
          <div className="flex flex-col items-center justify-center my-auto select-none">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.05em] leading-none text-[clamp(4.2rem,14vw,10rem)] text-white"
            >
              NK<span className="text-[#FF5733]">.</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-3 font-serif italic text-base sm:text-xl text-[#F1F0EC]/75"
            >
              Turning ideas into intelligent systems.
            </motion.p>
          </div>

          {/* Bottom hairline progress bar & tabular counter */}
          <div className="w-full max-w-[1440px] mx-auto">
            <div className="flex items-end justify-between mb-3">
              <span className="text-[11px] font-display uppercase tracking-[0.14em] text-[#F1F0EC]/55">
                Loading Portfolio
              </span>
              <span className="font-display font-bold text-3xl sm:text-4xl tabular-nums text-white leading-none">
                {String(progress).padStart(2, '0')}
                <span className="text-[#FF5733] text-xl sm:text-2xl ml-0.5">%</span>
              </span>
            </div>
            <div className="w-full h-[2px] bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#FF5733] origin-left"
                style={{ scaleX: progress / 100 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
