import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layout, Server, Database, Smartphone, Wrench } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const SkillsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { skills } = siteConfig;

  const getCategoryIcon = (category) => {
    if (category.includes('Programming')) return Code2;
    if (category.includes('Frontend')) return Layout;
    if (category.includes('Backend')) return Server;
    if (category.includes('Database')) return Database;
    if (category.includes('Android')) return Smartphone;
    return Wrench;
  };

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-white/5 bg-[#0E0E13] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914] mb-2">
            MY TECH STACK
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide">
            SKILLS &amp; CAPABILITIES
          </h2>
          <p className="text-sm text-[#A3A3AD] mt-2 max-w-xl">
            Technologies and tools I actively use to build full-stack web applications and native Android apps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, idx) => {
            const IconComp = getCategoryIcon(group.category);
            return (
              <motion.div
                key={group.category}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-[#141418] hover:bg-[#1C1C22] border border-white/10 hover:border-[#E50914]/50 rounded-2xl p-6 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-[#E50914]/15 text-[#E50914] flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#F5F5F1]">{group.category}</h3>
                    <p className="text-[11px] text-[#A3A3AD]">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-md bg-[#0B0B0F] border border-white/10 hover:border-[#E50914]/60 text-xs font-medium text-[#F5F5F1] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
