import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const AchievementsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { achievements } = siteConfig;

  return (
    <section id="achievements" className="py-16 sm:py-24 border-t border-white/5 bg-[#0B0B0F] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914] mb-2">
            HIGHLIGHTS &amp; EDUCATION
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide">
            ACHIEVEMENTS &amp; MILESTONES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => {
            const isEdu = item.type === 'Education';
            const IconComp = isEdu ? GraduationCap : Award;
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="bg-[#141418] hover:bg-[#1C1C22] border border-white/10 rounded-2xl p-6 transition-colors flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E50914]/15 text-[#E50914] flex items-center justify-center shrink-0 mt-0.5">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-white/10 text-[#E50914]">
                      {item.type}
                    </span>
                    <span className="text-xs font-semibold text-[#A3A3AD]">{item.period}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#F5F5F1] mt-1 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3A3AD] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
