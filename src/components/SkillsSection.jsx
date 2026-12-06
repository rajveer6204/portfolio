import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export const SkillsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { skillUniverse } = siteConfig;
  const [activeId, setActiveId] = useState(skillUniverse[0].id);

  const activeCategory =
    skillUniverse.find((cat) => cat.id === activeId) || skillUniverse[0];

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-white/5 bg-[#0a0a10] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914] mb-1">
          TECH STACK
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide mb-10">
          MY SKILL UNIVERSE
        </h2>

        {/* Split-Pane Category Selector + Skill Cards (matching reference video) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Sidebar */}
          <div className="lg:col-span-4 space-y-2" role="tablist" aria-label="Skill Categories">
            {skillUniverse.map((cat) => {
              const isSelected = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(cat.id)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] ${
                    isSelected
                      ? 'bg-[#1a1a22] border-l-4 border-l-[#E50914] border-white/15 text-[#F5F5F1] shadow-lg'
                      : 'bg-[#121218]/60 border-white/5 text-[#A1A1AA] hover:bg-[#1a1a22]/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-extrabold tracking-widest uppercase">
                      {cat.label}
                    </span>
                    <span className="text-[11px] font-mono-code text-[#A1A1AA]">
                      {cat.skills.length} skills
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA]/80 mt-1">{cat.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Right Skill Cards Grid */}
          <div className="lg:col-span-8 bg-[#121218] border border-white/10 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
              <div>
                <h3 className="text-lg font-extrabold text-[#F5F5F1] tracking-wide">
                  {activeCategory.label}
                </h3>
                <p className="text-xs text-[#A1A1AA]">{activeCategory.subtitle}</p>
              </div>
              <span className="text-xs font-mono-code text-[#E50914]">
                {activeCategory.skills.length} Technologies
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {activeCategory.skills.map((skill, idx) => (
                <motion.div
                  key={`${activeCategory.id}-${skill.name}`}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  whileHover={shouldReduceMotion ? {} : { y: -4 }}
                  className="bg-[#07070b] hover:bg-[#1a1a22] border border-white/10 hover:border-[#E50914]/60 rounded-xl p-5 transition-all flex flex-col justify-between"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center font-mono-code text-xs font-extrabold text-[#E50914] mb-4">
                    {skill.code}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[#F5F5F1]">
                      {skill.name}
                    </h4>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">{skill.tag}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
