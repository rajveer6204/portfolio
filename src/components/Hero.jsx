import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, FileText, User } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { siteConfig } from '../config/siteConfig';

export const Hero = ({ onReplayIntro, onOpenResume }) => {
  const shouldReduceMotion = useReducedMotion();
  const { personalInfo, seriesMeta } = siteConfig;

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 76;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[82vh] flex items-center py-12 sm:py-18 overflow-hidden cinema-bg"
    >
      {/* Atmospheric animated ambient orbs */}
      <div className="absolute -top-20 right-10 w-[460px] h-[460px] rounded-full bg-[#E50914]/14 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[420px] h-[420px] rounded-full bg-purple-700/14 blur-[130px] pointer-events-none" />
      <div className="hero-vignette absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-[#E50914] font-display text-base text-white">
                R
              </span>
              <span className="text-xs font-extrabold tracking-[0.28em] text-[#A1A1AA] uppercase">
                SERIES
              </span>
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl text-[#F5F5F1] tracking-[0.06em] leading-[0.92]">
              {personalInfo.firstName}
            </h1>
            <p className="text-xs sm:text-sm font-extrabold tracking-[0.35em] text-[#E50914] uppercase mt-1 mb-4">
              {seriesMeta.brandTag}
            </p>

            {/* Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#A1A1AA] mb-3">
              <span className="text-emerald-400 font-bold">{seriesMeta.yearRange}</span>
              <span>•</span>
              <span>{personalInfo.education}</span>
              <span>•</span>
              <span>{personalInfo.location}</span>
            </div>

            <p className="text-xs sm:text-sm font-bold tracking-[0.14em] text-[#F5F5F1] uppercase mb-4">
              {personalInfo.subtitleLine}
            </p>

            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl leading-relaxed mb-8">
              {personalInfo.heroDescription}
            </p>

            {/* Two Main CTAs + Explore Portfolio */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-7">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white hover:bg-white/90 text-[#07070b] font-bold text-sm sm:text-base transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Explore Portfolio</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white/12 hover:bg-white/22 text-[#F5F5F1] font-semibold text-sm sm:text-base border border-white/15 backdrop-blur-md transition-all hover:-translate-y-0.5 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-md bg-transparent hover:bg-white/10 text-[#A1A1AA] hover:text-white text-xs sm:text-sm font-semibold border border-white/10 transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#E50914]" />
                <span>Play Intro</span>
              </button>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#E50914] text-[#F5F5F1] border border-white/10 transition-colors"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#E50914] text-[#F5F5F1] border border-white/10 transition-colors"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#E50914] text-[#F5F5F1] border border-white/10 transition-colors"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Atmospheric Profile Poster Frame */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-80 sm:w-88 sm:h-[420px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a1a24] via-[#111118] to-[#07070b] border border-white/12 shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col items-center justify-center text-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(229,9,20,0.2),transparent_68%)] pointer-events-none z-10" />

              {personalInfo.profileImage ? (
                <>
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top brightness-95 contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-transparent to-[#07070b]/30 pointer-events-none z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07070b]/60 via-transparent to-transparent pointer-events-none z-10" />
                </>
              ) : (
                <div className="relative z-10 flex flex-col items-center p-6">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#07070b]/80 border-2 border-[#E50914]/50 flex items-center justify-center mb-5 shadow-[0_0_40px_rgba(229,9,20,0.25)]">
                    <User className="w-14 h-14 text-[#F5F5F1]/80" />
                  </div>
                  <span className="font-display text-3xl text-[#F5F5F1] tracking-wider">
                    {personalInfo.name.toUpperCase()}
                  </span>
                  <span className="text-xs font-semibold text-[#E50914] tracking-widest uppercase mt-1">
                    {personalInfo.title}
                  </span>
                  <span className="mt-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#A1A1AA]">
                    {personalInfo.education}
                  </span>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07070b] to-transparent pointer-events-none z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
