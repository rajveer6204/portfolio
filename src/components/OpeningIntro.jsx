import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const OpeningIntro = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const { seriesMeta, personalInfo } = siteConfig;
  const [revealed, setRevealed] = useState(shouldReduceMotion);

  // Beat 1 (0.0s): Centered "RAJVEER / THE SERIES"
  // Beat 2 (0.75s): Title glides up + Large bright B&W portrait & Play button reveal
  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setTimeout(() => setRevealed(true), 750);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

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
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] h-[100svh] w-full bg-[#050508] flex flex-col items-center justify-center px-4 sm:px-6 py-4 select-none overflow-hidden"
      role="dialog"
      aria-label="Opening Intro"
    >
      {/* Subtle dark red & burgundy ambient lighting */}
      <motion.div
        initial={{ opacity: 0.35 }}
        animate={{ opacity: revealed ? 0.85 : 0.45 }}
        transition={{ duration: 1.0 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(153,27,27,0.22)_0%,rgba(229,9,20,0.08)_38%,transparent_72%)] pointer-events-none"
      />

      {/* Top-right Skip Intro */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A1A1AA] hover:text-white transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] rounded-sm px-2 py-1"
      >
        Skip Intro
      </button>

      {/* Main Centered Composition */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-3xl w-full">
        {/* Title Block */}
        <motion.div
          layout
          initial={shouldReduceMotion ? {} : { scale: 1.06, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-[#F5F5F1] tracking-[0.06em] leading-none drop-shadow-[0_0_32px_rgba(255,255,255,0.18)]">
            {seriesMeta.brandName}
          </h1>

          <motion.p
            initial={shouldReduceMotion ? {} : { opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.38em' }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-1.5 text-[10px] sm:text-xs font-extrabold text-[#E50914] uppercase"
          >
            {seriesMeta.brandTag}
          </motion.p>
        </motion.div>

        {/* Portrait + Intro Text + Play Button */}
        {revealed && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center mt-4 sm:mt-5 w-full"
          >
            {personalInfo.profileImage && (
              <div className="relative flex items-center justify-center">
                {/* Soft white spotlight behind portrait */}
                <div
                  aria-hidden="true"
                  className="absolute w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.06)_45%,transparent_72%)] blur-xl pointer-events-none"
                />

                {/* Thin vertical decorative accent lines beside portrait */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-5 lg:-left-7 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-[#E50914]/80 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-5 lg:-right-7 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent"
                />

                {/* Large Bright B&W Transparent Portrait (floats on dark stage) */}
                <div className="relative w-[78vw] max-w-[320px] h-[38svh] min-h-[220px] sm:w-[360px] sm:max-w-none sm:h-[44svh] lg:w-[420px] lg:h-[48svh] max-h-[440px] flex items-end justify-center overflow-hidden">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-contain object-bottom grayscale brightness-115 contrast-115 drop-shadow-[0_0_35px_rgba(255,255,255,0.18)]"
                  />
                  {/* Subtle bottom edge blend so torso fades cleanly into #050508 */}
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050508] via-[#050508]/60 to-transparent pointer-events-none" />
                </div>
              </div>
            )}

            {/* Centered Intro Text & White Pill Play Button */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-4 sm:mt-5 relative z-20 flex flex-col items-center px-2"
            >
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.24em] text-[#F5F5F1] uppercase">
                ASPIRING FULL STACK DEVELOPER
              </p>
              <p className="mt-1 text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] uppercase">
                B.TECH CSE (FULL STACK DEVELOPMENT)
              </p>

              <motion.button
                type="button"
                onClick={onComplete}
                whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                className="group mt-4 sm:mt-5 inline-flex items-center gap-2.5 px-9 py-2.5 sm:py-3 rounded-full bg-white hover:bg-white/95 text-[#050508] font-bold text-sm sm:text-base shadow-[0_0_30px_rgba(255,255,255,0.28)] hover:shadow-[0_0_40px_rgba(229,9,20,0.45)] transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
              >
                <Play className="w-4 h-4 fill-current text-[#050508] transition-transform duration-200 group-hover:translate-x-0.5" />
                <span>Play</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
