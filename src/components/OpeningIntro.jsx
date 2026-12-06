import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const OpeningIntro = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const { seriesMeta, personalInfo } = siteConfig;
  const [revealed, setRevealed] = useState(shouldReduceMotion);

  // Beat 1 (0.0s): Centered "RAJVEER / THE SERIES"
  // Beat 2 (0.85s): Title glides up + Portrait & Play button reveal seamlessly
  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setTimeout(() => setRevealed(true), 850);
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
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] bg-[#050508] flex flex-col items-center justify-center px-6 py-8 select-none overflow-hidden"
      role="dialog"
      aria-label="Opening Intro"
    >
      {/* Atmospheric crimson & purple spotlight */}
      <motion.div
        initial={{ opacity: 0.35 }}
        animate={{ opacity: revealed ? 0.85 : 0.45 }}
        transition={{ duration: 1.0 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(229,9,20,0.24)_0%,rgba(88,28,135,0.14)_36%,transparent_68%)] pointer-events-none"
      />

      {/* Subtle top-right Skip Intro (matching 00:00/00:01) */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-6 right-6 z-20 text-[11px] font-semibold tracking-widest uppercase text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
      >
        Skip Intro
      </button>

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">
        {/* Beat 1 -> Beat 2: Title starts centered, then smoothly glides up */}
        <motion.div
          layout
          initial={shouldReduceMotion ? {} : { scale: 1.08, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl font-bold text-[#F5F5F1] tracking-[0.06em] leading-none drop-shadow-[0_0_40px_rgba(229,9,20,0.4)]">
            {seriesMeta.brandName}
          </h1>

          <motion.p
            initial={shouldReduceMotion ? {} : { opacity: 0, letterSpacing: '0.55em' }}
            animate={{ opacity: 1, letterSpacing: '0.38em' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-2 text-[11px] sm:text-xs font-extrabold text-[#E50914] uppercase"
          >
            {seriesMeta.brandTag}
          </motion.p>
        </motion.div>

        {/* Beat 2: Seamless feathered portrait + subtitle + Play button */}
        {revealed && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center mt-2 sm:mt-4 w-full"
          >
            {personalInfo.profileImage && (
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top brightness-95 contrast-115"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 72% 76% at 50% 44%, #000 45%, rgba(0,0,0,0.6) 68%, transparent 95%)',
                    maskImage:
                      'radial-gradient(ellipse 72% 76% at 50% 44%, #000 45%, rgba(0,0,0,0.6) 68%, transparent 95%)'
                  }}
                />
                {/* Bottom fade into dark stage */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050508] via-[#050508]/75 to-transparent pointer-events-none" />
              </div>
            )}

            {/* Subtitle & Play Button overlapping the lower fade like the video */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="-mt-12 relative z-20 flex flex-col items-center"
            >
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.22em] text-[#F5F5F1]/90 uppercase px-4">
                {personalInfo.title} • {personalInfo.education}
              </p>

              <motion.button
                type="button"
                onClick={onComplete}
                whileHover={shouldReduceMotion ? {} : { scale: 1.07 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                className="mt-4 inline-flex items-center gap-2.5 px-9 py-2.5 rounded-full bg-white hover:bg-white/90 text-[#050508] font-bold text-sm sm:text-base shadow-[0_0_35px_rgba(255,255,255,0.28)] transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
