import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const OpeningIntro = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const { seriesMeta, personalInfo } = siteConfig;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] bg-[#050508] flex flex-col items-center justify-center px-6 py-8 select-none overflow-hidden"
      role="dialog"
      aria-label="Opening Intro"
    >
      {/* Subtle crimson & purple ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.22)_0%,rgba(88,28,135,0.12)_38%,transparent_68%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        {/* 1. Name appears first */}
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-[#F5F5F1] tracking-[0.06em] leading-none drop-shadow-[0_0_35px_rgba(229,9,20,0.35)]"
        >
          {seriesMeta.brandName}
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, letterSpacing: '0.45em' }}
          animate={{ opacity: 1, letterSpacing: '0.35em' }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-2 text-[11px] sm:text-xs font-extrabold text-[#E50914] uppercase"
        >
          {seriesMeta.brandTag}
        </motion.p>

        {/* 2. Photo appears below/over with dark vignette */}
        {personalInfo.profileImage && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
            className="relative w-52 h-56 sm:w-64 sm:h-72 mt-5 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
          >
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top brightness-95 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/35 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/45 via-transparent to-[#050508]/45 pointer-events-none" />
          </motion.div>
        )}

        {/* 3. Subtitle */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.7 }}
          className="mt-4 text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#F5F5F1]/85 uppercase"
        >
          {personalInfo.title} • {personalInfo.education}
        </motion.p>

        {/* 4. Play Button — waits for user click before moving forward */}
        <motion.button
          type="button"
          onClick={onComplete}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
          className="mt-6 inline-flex items-center gap-2.5 px-8 py-3 rounded-full bg-white hover:bg-white/90 text-[#050508] font-bold text-sm sm:text-base shadow-[0_8px_30px_rgba(255,255,255,0.2)] transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Play</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
