import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Film, Calendar } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const JourneySection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { journeySeasons } = siteConfig;
  const [activeIdx, setActiveIdx] = useState(0);

  const currentSeason = journeySeasons[activeIdx];

  return (
    <section id="journey" className="py-16 sm:py-24 border-t border-white/5 bg-[#07070b] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914] mb-1">
              TIMELINE
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide">
              MY JOURNEY
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Journey Seasons">
            {journeySeasons.map((s, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={s.season}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] ${
                    isSelected
                      ? 'bg-[#E50914] text-white shadow-[0_4px_15px_rgba(229,9,20,0.35)]'
                      : 'bg-[#121218] text-[#A1A1AA] hover:text-white border border-white/10'
                  }`}
                >
                  Season {s.season}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F1]">
              {currentSeason.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-0.5">{currentSeason.subtitle}</p>
          </div>
          <span className="text-xs font-semibold text-[#A1A1AA] inline-flex items-center gap-1.5">
            <Film className="w-4 h-4 text-[#E50914]" />
            {currentSeason.episodes.length} Episodes
          </span>
        </div>

        <div className="space-y-4">
          {currentSeason.episodes.map((ep, idx) => (
            <motion.div
              key={`${currentSeason.season}-${ep.ep}`}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="bg-[#121218] hover:bg-[#1a1a22] border border-white/10 rounded-xl p-5 sm:p-6 transition-all flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            >
              <div className="shrink-0 w-16 h-16 rounded-xl bg-[#07070b] border border-white/10 flex flex-col items-center justify-center">
                <span className="text-[10px] font-bold text-[#E50914] uppercase">
                  S{currentSeason.season}
                </span>
                <span className="font-display text-2xl text-[#F5F5F1] leading-none">
                  {ep.ep}
                </span>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h4 className="text-base sm:text-lg font-bold text-[#F5F5F1]">
                    {ep.title}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-xs text-[#A1A1AA]">
                    <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                    {ep.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {ep.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
