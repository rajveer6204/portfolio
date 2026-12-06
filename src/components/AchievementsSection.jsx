import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const AchievementsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { topMoments } = siteConfig;

  return (
    <section id="top-moments" className="py-16 sm:py-24 border-t border-white/5 bg-[#07070b] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914] mb-1">
          MILESTONES &amp; EDUCATION
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide mb-8">
          TOP MOMENTS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {topMoments.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={shouldReduceMotion ? {} : { y: -4 }}
              className={`bg-[#121218] border ${item.glow} rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between shadow-lg`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-0.5 rounded-sm bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-extrabold tracking-widest uppercase">
                    {item.badge}
                  </span>
                  <Award className="w-4 h-4 text-[#E50914]" />
                </div>

                <h3 className="text-base font-bold text-[#F5F5F1] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  {item.detail}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 text-[11px] font-semibold text-[#F5F5F1]/80">
                {item.period}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
