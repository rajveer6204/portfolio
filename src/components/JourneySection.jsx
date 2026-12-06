import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Film, Calendar, Clock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const JourneySection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { seasons } = siteConfig;
  const [activeSeasonIdx, setActiveSeasonIdx] = useState(0);

  const currentSeason = seasons[activeSeasonIdx];

  return (
    <section id="experience" className="py-16 sm:py-24 border-t border-white/5 bg-[#0E0E13] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914] mb-2">
              MY JOURNEY
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide">
              SEASONS &amp; EPISODES
            </h2>
          </div>

          {/* Season Selector Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Journey Seasons">
            {seasons.map((season, idx) => {
              const isSelected = activeSeasonIdx === idx;
              return (
                <button
                  key={season.seasonNumber}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSeasonIdx(idx)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] ${
                    isSelected
                      ? 'bg-[#E50914] text-white shadow-[0_4px_15px_rgba(229,9,20,0.35)]'
                      : 'bg-[#141418] text-[#A3A3AD] hover:text-white border border-white/10'
                  }`}
                >
                  Season {season.seasonNumber}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Season Header */}
        <div className="mb-6 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F1]">
              {currentSeason.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#A3A3AD] mt-0.5">
              {currentSeason.subtitle}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#A3A3AD] inline-flex items-center gap-1.5">
            <Film className="w-4 h-4 text-[#E50914]" />
            {currentSeason.episodes.length} Episodes
          </span>
        </div>

        {/* Episodes List */}
        <div className="space-y-4">
          {currentSeason.episodes.map((episode, idx) => (
            <motion.div
              key={`${currentSeason.seasonNumber}-${episode.ep}`}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="bg-[#141418] hover:bg-[#1C1C22] border border-white/10 hover:border-white/20 rounded-xl p-5 sm:p-6 transition-all flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            >
              {/* Episode Number Badge */}
              <div className="shrink-0 w-16 h-16 rounded-xl bg-[#0B0B0F] border border-white/10 flex flex-col items-center justify-center">
                <span className="text-[10px] font-bold text-[#E50914] uppercase">
                  S{currentSeason.seasonNumber}
                </span>
                <span className="font-display text-2xl text-[#F5F5F1] leading-none">
                  {episode.ep}
                </span>
              </div>

              {/* Episode Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h4 className="text-base sm:text-lg font-bold text-[#F5F5F1]">
                    {episode.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-[#A3A3AD]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                      {episode.period}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-white/5 border border-white/10">
                      <Clock className="w-3 h-3" />
                      {episode.duration}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#A3A3AD] leading-relaxed">
                  {episode.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
