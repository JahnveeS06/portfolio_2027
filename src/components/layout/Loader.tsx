import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../../data/content';

interface LoaderProps {
  onDone?: () => void;
}

export function Loader({ onDone }: LoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      onDone?.();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[5000] flex flex-col items-center justify-center bg-[#1A0708]"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#BFA062]/45">
            <motion.svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <motion.circle
                cx="60"
                cy="60"
                r="58"
                fill="none"
                stroke="#BFA062"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.svg>
            <motion.span
              className="font-display text-3xl italic tracking-wider text-[#F1E9DF]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {PROFILE.initials}
            </motion.span>
          </div>
          <motion.span
            className="mt-5 text-[11px] font-light tracking-[0.34em] text-[#BFA062] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            {PROFILE.name}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
