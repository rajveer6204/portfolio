import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const OpeningIntro = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const { seriesMeta } = siteConfig;

  useEffect(() => {
    const duration = shouldReduceMotion ? 600 : 2300;
    const timer = setTimeout(onComplete, duration);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] bg-[#050508] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
      role="dialog"
      aria-label="Opening Intro"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.22)_0%,rgba(88,28,135,0.12)_38%,transparent_68%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl sm:text-8xl md:text-9xl text-[#F5F5F1] tracking-[0.08em] leading-none drop-shadow-[0_0_35px_rgba(229,9,20,0.3)]"
        >
          {seriesMeta.brandName}
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.38em' }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-2 text-xs sm:text-sm font-extrabold text-[#E50914] uppercase"
        >
          {seriesMeta.brandTag}
        </motion.p>

        <div className="mt-8 w-52 sm:w-64 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: shouldReduceMotion ? 0.5 : 2.0, ease: 'easeInOut' }}
            className="h-full bg-[#E50914] shadow-[0_0_12px_#E50914]"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold text-[#F5F5F1] border border-white/15 backdrop-blur-md transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
      >
        <span>Skip Intro</span>
        <SkipForward className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
