import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const MARQUEE_PRIMARY = [
  'ASPIRING FULL STACK DEVELOPER',
  'B.TECH CSE',
  'FULL STACK DEVELOPMENT',
  'SOFTWARE DEVELOPER',
  'RAJVEER SINGH'
];

const MARQUEE_SECONDARY = [
  'REACT.JS',
  'NODE.JS',
  'EXPRESS.JS',
  'MONGODB',
  'SQL',
  'SUPABASE',
  'JAVA',
  'C++',
  'NEARNEST',
  'SKY VAULT'
];

const PARTICLES = [
  { top: '14%', left: '18%', delay: '0s', size: 'w-1 h-1' },
  { top: '26%', left: '82%', delay: '1.2s', size: 'w-1.5 h-1.5' },
  { top: '42%', left: '12%', delay: '2.4s', size: 'w-1 h-1' },
  { top: '60%', left: '88%', delay: '0.8s', size: 'w-1 h-1' },
  { top: '75%', left: '24%', delay: '1.9s', size: 'w-1.5 h-1.5' },
  { top: '82%', left: '72%', delay: '3.1s', size: 'w-1 h-1' },
  { top: '20%', left: '52%', delay: '2.7s', size: 'w-1 h-1' },
  { top: '68%', left: '46%', delay: '1.5s', size: 'w-1 h-1' }
];

const MarqueeTrack = ({ items }) => (
  <div className="flex items-center shrink-0">
    {items.map((text, idx) => (
      <span key={`${text}-${idx}`} className="inline-flex items-center">
        <span className="px-3 sm:px-4 whitespace-nowrap">{text}</span>
        <span className="text-[#E50914] text-xs sm:text-sm" aria-hidden="true">
          ✦
        </span>
      </span>
    ))}
  </div>
);

export const OpeningIntro = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const { seriesMeta, personalInfo } = siteConfig;
  const [revealed, setRevealed] = useState(shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setTimeout(() => setRevealed(true), 700);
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
      className="fixed inset-0 z-[100] bg-[#040406] flex flex-col justify-between py-4 sm:py-6 select-none overflow-hidden"
      role="dialog"
      aria-label="Opening Intro"
    >
      {/* Film grain + Burgundy/Crimson ambient lighting */}
      <div className="film-grain absolute inset-0 pointer-events-none z-30 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(127,29,29,0.22)_0%,rgba(229,9,20,0.08)_35%,transparent_70%)] pointer-events-none" />

      {/* Subtle animated particles */}
      {!shouldReduceMotion &&
        PARTICLES.map((p, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{ top: p.top, left: p.left, animationDelay: p.delay }}
            className={`animate-mote absolute ${p.size} rounded-full bg-white/40 pointer-events-none`}
          />
        ))}

      {/* Vertical Side Labels (Desktop/Tablet) */}
      <div
        aria-hidden="true"
        className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20 pointer-events-none"
      >
        <span className="w-px h-12 bg-gradient-to-b from-transparent to-white/30" />
        <span className="text-[10px] font-semibold tracking-[0.32em] text-white/50 uppercase [writing-mode:vertical-rl] rotate-180">
          PORTFOLIO
        </span>
        <span className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </div>

      <div
        aria-hidden="true"
        className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20 pointer-events-none"
      >
        <span className="w-px h-12 bg-gradient-to-b from-transparent to-[#E50914]/60" />
        <span className="text-[10px] font-semibold tracking-[0.32em] text-white/50 uppercase [writing-mode:vertical-rl]">
          2026
        </span>
        <span className="w-px h-12 bg-gradient-to-b from-[#E50914]/60 to-transparent" />
      </div>

      {/* Top Bar: Thin decorative rule + Skip Intro */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#E50914] animate-pulse" />
          <span className="text-[10px] font-semibold tracking-[0.28em] text-white/60 uppercase">
            INDIA • B.TECH CSE
          </span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/60 hover:text-white transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] rounded-sm px-2 py-1"
        >
          Skip Intro
        </button>
      </div>

      {/* Center Stage: Title + Large Bright B&W Portrait */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 my-auto">
        <motion.div
          layout
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-[#F5F5F1] tracking-[0.06em] leading-none drop-shadow-[0_0_30px_rgba(255,255,255,0.22)]">
            {seriesMeta.brandName}
          </h1>
          <p className="mt-1.5 text-[10px] sm:text-xs font-extrabold tracking-[0.42em] text-[#E50914] uppercase">
            {seriesMeta.brandTag}
          </p>
        </motion.div>

        {/* Large Bright B&W Portrait with Soft White Spotlight */}
        {revealed && personalInfo.profileImage && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-4 sm:mt-5 flex items-center justify-center"
          >
            {/* Soft white spotlight behind portrait */}
            <div
              aria-hidden="true"
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_42%,transparent_72%)] blur-xl pointer-events-none"
            />

            {/* Thin vertical decorative line beside image */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-6 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-[#E50914]/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-6 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent"
            />

            {/* Cinematic Portrait Frame */}
            <div className="relative w-56 h-60 sm:w-72 sm:h-76 md:w-80 md:h-84 rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_70px_rgba(255,255,255,0.14)] bg-[#0c0c10]">
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-top grayscale contrast-125 brightness-110"
              />
              {/* Subtle edge blend only at the very bottom, keeping face bright & clear */}
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#040406]/80 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Stage: Dual Seamless Moving Marquee + Interactive Play Button */}
      <div className="relative z-20 w-full flex flex-col items-center gap-4">
        {/* Dual Marquee */}
        <div className="marquee-wrapper w-full border-y border-white/10 bg-black/50 backdrop-blur-xs py-2 sm:py-2.5 overflow-hidden space-y-1">
          {/* Row 1: Primary Marquee */}
          <div className="overflow-hidden w-full">
            <div className="animate-marquee-fast text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#F5F5F1] uppercase">
              <MarqueeTrack items={MARQUEE_PRIMARY} />
              <MarqueeTrack items={MARQUEE_PRIMARY} />
            </div>
          </div>

          {/* Row 2: Complementary Slower Marquee */}
          <div className="overflow-hidden w-full">
            <div className="animate-marquee-slow text-[10px] sm:text-[11px] font-medium tracking-[0.25em] text-[#A1A1AA] uppercase">
              <MarqueeTrack items={MARQUEE_SECONDARY} />
              <MarqueeTrack items={MARQUEE_SECONDARY} />
            </div>
          </div>
        </div>

        {/* Interactive Play Button */}
        <motion.button
          type="button"
          onClick={onComplete}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
          className="group inline-flex items-center gap-3 px-9 py-2.5 sm:py-3 rounded-full bg-white hover:bg-white/95 text-[#040406] font-bold text-sm sm:text-base shadow-[0_0_35px_rgba(255,255,255,0.28)] hover:shadow-[0_0_45px_rgba(229,9,20,0.45)] transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
        >
          <Play className="w-4 h-4 fill-current transition-transform duration-200 group-hover:translate-x-0.5 group-hover:scale-110" />
          <span className="tracking-wider uppercase text-xs sm:text-sm">Play</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
