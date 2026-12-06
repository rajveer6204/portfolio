import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Code2, Smartphone, Target } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const AboutSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { personalInfo } = siteConfig;

  const pillars = [
    {
      icon: GraduationCap,
      title: 'CS & Engineering Roots',
      text: 'Diploma in Mechanical Engineering (2022–2024) followed by B.Tech in Computer Science Engineering (2024–Present).'
    },
    {
      icon: Code2,
      title: 'Full Stack Development',
      text: 'Building responsive frontends with React & Tailwind CSS alongside Node.js, Express, REST APIs, SQL, and NoSQL.'
    },
    {
      icon: Smartphone,
      title: 'Android Engineering',
      text: 'Crafting practical mobile applications with Kotlin, Jetpack Compose, and Firebase in Android Studio.'
    },
    {
      icon: Target,
      title: 'Career Focus',
      text: personalInfo.careerGoal
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 border-t border-white/5 bg-[#0B0B0F] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914] mb-2">
            ABOUT ME
          </p>
          <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide mb-8">
            MY STORY
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Story Narrative */}
            <div className="lg:col-span-7 bg-[#141418] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
              {personalInfo.aboutStory.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#A3A3AD] leading-relaxed">
                  {para}
                </p>
              ))}

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3 text-xs font-semibold text-[#F5F5F1]">
                <span className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10">
                  📍 {personalInfo.location}
                </span>
                <span className="px-3 py-1.5 rounded-md bg-[#E50914]/15 border border-[#E50914]/40 text-[#F5F5F1]">
                  Open to Internships &amp; Full Stack Roles
                </span>
              </div>
            </div>

            {/* 4 Pillars */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {pillars.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-[#141418] hover:bg-[#1C1C22] border border-white/10 rounded-xl p-5 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-lg bg-[#E50914]/15 text-[#E50914] flex items-center justify-center shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#F5F5F1]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A3A3AD] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
