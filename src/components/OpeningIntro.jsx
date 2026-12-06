import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const OpeningIntro = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const { seriesMeta } = siteConfig;

  useEffect(() => {
    const duration = shouldReduceMotion ? 600 : 2400;
    const timer = setTimeout(() => {
      onComplete();
    }, duration);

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
      className="fixed inset-0 z-[100] bg-[#060608] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
      role="dialog"
      aria-label="Opening Intro Sequence"
    >
      {/* Subtle radial red ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.22)_0%,transparent_58%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        {/* Stylized 'R' Monogram */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex items-center justify-center w-20 h-20 rounded-2xl bg-[#141418] border border-red-600/40 shadow-[0_0_50px_rgba(229,9,20,0.35)]"
        >
          <span className="font-display text-5xl text-[#E50914] tracking-wider">R</span>
        </motion.div>

        {/* Series Title */}
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { y: 16, opacity: 0, letterSpacing: '0.2em' }}
          animate={{ y: 0, opacity: 1, letterSpacing: '0.08em' }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          className="font-display text-4xl sm:text-6xl md:text-7xl text-[#F5F5F1] tracking-widest"
        >
          {seriesMeta.brandTitle}:{' '}
          <span className="text-[#E50914]">{seriesMeta.brandSubtitle}</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-3 text-sm sm:text-base text-[#A3A3AD] font-medium tracking-wide"
        >
          {seriesMeta.tagline}
        </motion.p>

        {/* Subtle loading bar */}
        <div className="mt-8 w-56 sm:w-72 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: shouldReduceMotion ? 0.5 : 2.1, ease: 'easeInOut' }}
            className="h-full bg-[#E50914] shadow-[0_0_12px_#E50914]"
          />
        </div>
      </div>

      {/* Skip Intro Button */}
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
