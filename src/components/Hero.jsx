import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Compass, Download, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { siteConfig } from '../config/siteConfig';

export const Hero = ({ onReplayIntro }) => {
  const shouldReduceMotion = useReducedMotion();
  const { personalInfo, seriesMeta } = siteConfig;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 76;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[82vh] flex items-center py-14 sm:py-20 overflow-hidden"
    >
      {/* Cinematic Background Grid + Subtle Red Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#E50914]/15 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-red-900/10 blur-[120px] pointer-events-none" />
      <div className="hero-vignette absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Cinematic Title & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Series Origin Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#E50914] text-white text-[11px] font-extrabold tracking-widest uppercase">
                R ORIGINAL SERIES
              </span>
              <span className="text-xs font-semibold text-[#A3A3AD] tracking-wider">
                {seriesMeta.releaseYear} • {seriesMeta.seasonsCount} • {seriesMeta.rating}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#F5F5F1] tracking-wider leading-[0.95] mb-4">
              {personalInfo.name}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl font-semibold text-[#F5F5F1]/90 mb-4">
              {personalInfo.title}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#A3A3AD] max-w-2xl leading-relaxed mb-8">
              {personalInfo.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white hover:bg-white/90 text-[#0B0B0F] font-bold text-sm sm:text-base transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play Introduction</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E50914] hover:bg-[#f6121d] text-white font-bold text-sm sm:text-base transition-all shadow-[0_6px_25px_rgba(229,9,20,0.4)] hover:-translate-y-0.5 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-white"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Projects</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                download="Rajveer_Singh_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white/10 hover:bg-white/20 text-[#F5F5F1] font-semibold text-sm sm:text-base border border-white/15 backdrop-blur-md transition-all hover:-translate-y-0.5 focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 text-xs font-medium text-[#A3A3AD]">
              <span className="uppercase tracking-widest text-[11px]">Connect</span>
              <span className="h-px w-6 bg-white/20" />
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/15 text-[#F5F5F1] border border-white/10 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/15 text-[#F5F5F1] border border-white/10 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Cinematic Series Terminal Card (No fake portrait) */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#141418]/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
              {/* Terminal Top Bar */}
              <div className="px-4 py-3 bg-[#1C1C22] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E50914]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono-code text-[#A3A3AD]">
                  <Terminal className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>rajveer.series.config.js</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-sm bg-[#E50914]/20 text-[#E50914]">
                  LIVE
                </span>
              </div>

              {/* Code Preview */}
              <div className="p-5 sm:p-6 font-mono-code text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                <pre className="text-[#F5F5F1]">
                  <code>
                    <span className="text-[#E50914]">const</span>{' '}
                    <span className="text-sky-300">series</span> = &#123;{'\n'}
                    {'  '}title: <span className="text-emerald-300">&quot;PORTFOLIO: THE SERIES&quot;</span>,{'\n'}
                    {'  '}lead: <span className="text-emerald-300">&quot;Rajveer Singh&quot;</span>,{'\n'}
                    {'  '}degree: <span className="text-emerald-300">&quot;B.Tech CSE&quot;</span>,{'\n'}
                    {'  '}focus: [{'\n'}
                    {'    '}<span className="text-amber-300">&quot;Full Stack / MERN&quot;</span>,{'\n'}
                    {'    '}<span className="text-amber-300">&quot;Android (Kotlin + Compose)&quot;</span>{'\n'}
                    {'  '}],{'\n'}
                    {'  '}productions: [<span className="text-emerald-300">&quot;NearNest&quot;</span>, <span className="text-emerald-300">&quot;Sky Vault&quot;</span>],{'\n'}
                    {'  '}status: <span className="text-emerald-300">&quot;Open to Internships &amp; SDE Roles&quot;</span>{'\n'}
                    &#125;;
                  </code>
                </pre>
              </div>

              {/* Series Metadata Footer */}
              <div className="px-5 py-3 bg-[#101014] border-t border-white/5 flex items-center justify-between text-[11px] text-[#A3A3AD]">
                <span>{seriesMeta.qualityBadge}</span>
                <span className="text-[#F5F5F1] font-medium">Now Streaming</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
