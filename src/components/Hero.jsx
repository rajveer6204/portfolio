import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { ArrowRight, Mail, Code, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';
import { motion } from 'framer-motion';

export const Hero = () => {
  const { personalInfo } = siteConfig;

  return (
    <section id="home" className="relative pt-6 pb-14 lg:pt-12 lg:pb-20 overflow-hidden">
      {/* Background Decorative Lime Fluid Glows (matching mockup) */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-lime-300/30 rounded-full filter blur-3xl pointer-events-none -translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute top-8 right-0 w-[420px] h-[420px] bg-lime-200/35 rounded-full filter blur-3xl pointer-events-none translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Introductions & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Friendly Greeting Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lime-100/90 border border-lime-200/80 text-slate-800 text-sm font-medium mb-4 shadow-xs">
              <span className="text-base">👋</span>
              <span>Hello, I'm</span>
            </div>

            {/* Name with Lime Green accent */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 mb-3">
              {personalInfo.name}{' '}
              <span className="text-lime-500">{personalInfo.surname}</span>
            </h1>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight tracking-tight mb-4">
              <span className="block">{personalInfo.headline.part1}</span>
              <span className="block mt-1">
                {personalInfo.headline.part2}{' '}
                <span className="text-lime-500 font-extrabold">
                  {personalInfo.headline.accent}
                </span>{' '}
                {personalInfo.headline.part3}
              </span>
            </h2>

            {/* Subtitle / Bio summary */}
            <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl mb-2">
              {personalInfo.role}
            </p>
            <p className="text-sm sm:text-base text-slate-500 max-w-xl mb-8 leading-relaxed">
              {personalInfo.tagline}
            </p>

            {/* CTA Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-4">
              {/* View Projects Button */}
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-lime-400 hover:bg-lime-500 text-slate-950 font-semibold px-6 py-3 rounded-full text-sm sm:text-base transition-all duration-200 shadow-md shadow-lime-300/60 hover:shadow-lg hover:shadow-lime-400/40 hover:-translate-y-0.5"
              >
                <Code className="w-4 h-4" />
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </a>

              {/* Contact Me Button */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-medium px-6 py-3 rounded-full text-sm sm:text-base border border-slate-300 hover:border-slate-800 transition-all duration-200 shadow-xs hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-slate-600" />
                <span>Contact Me</span>
              </a>

              {/* Vertical Divider */}
              <div className="hidden sm:block h-7 w-px bg-slate-300 mx-1"></div>

              {/* Social Icons */}
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full text-slate-700 hover:text-slate-950 hover:bg-lime-100/70 border border-slate-200/80 transition-all duration-200"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full text-slate-700 hover:text-slate-950 hover:bg-lime-100/70 border border-slate-200/80 transition-all duration-200"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full text-slate-700 hover:text-slate-950 hover:bg-lime-100/70 border border-slate-200/80 transition-all duration-200"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Laptop Mockup & Floating Tech Badges (Matching Mockup) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 relative flex items-center justify-center pt-6 lg:pt-0"
          >
            {/* Subtle Aura Ring */}
            <div className="absolute inset-0 m-auto w-72 sm:w-80 h-72 sm:h-80 rounded-full border border-lime-300/40 bg-radial from-lime-200/30 to-transparent pointer-events-none"></div>

            {/* Floating "Code Build Innovate" Callout */}
            <div className="absolute -top-4 right-2 sm:right-6 text-right select-none pointer-events-none hidden sm:block">
              <span className="font-serif italic text-lg sm:text-xl font-bold tracking-tight text-slate-700 leading-tight block">
                Code<br />
                Build<br />
                <span className="text-lime-600">Innovate</span>
              </span>
            </div>

            {/* Sparkles */}
            <div className="absolute top-6 left-4 text-lime-400 animate-pulse pointer-events-none">
              <Sparkles className="w-5 h-5" />
            </div>

            {/* 3D-Styled Laptop Mockup Container */}
            <div className="relative w-full max-w-md mx-auto pt-2 pb-6 px-2">
              {/* Laptop Screen Body */}
              <div className="relative mx-auto w-[285px] sm:w-[350px] bg-slate-900 rounded-t-2xl p-2.5 shadow-2xl border-4 border-slate-800">
                {/* Camera dot */}
                <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mx-auto mb-1.5"></div>
                {/* Screen Display */}
                <div className="w-full h-44 sm:h-52 bg-gradient-to-b from-slate-950 to-slate-900 rounded-lg p-4 flex flex-col justify-center items-center relative overflow-hidden border border-slate-800">
                  {/* Center Glowing Code Bracket Icon */}
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="font-mono text-4xl sm:text-5xl font-black text-lime-400 drop-shadow-[0_0_15px_rgba(163,230,53,0.7)] tracking-wider">
                      &lt;/&gt;
                    </span>
                    <span className="text-xs font-mono text-lime-300/80 mt-2 tracking-widest uppercase">
                      Dev Workspace
                    </span>
                  </div>
                </div>
              </div>

              {/* Laptop Base */}
              <div className="relative mx-auto w-[320px] sm:w-[395px] h-3.5 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-b-xl shadow-xl flex justify-center">
                {/* Center groove */}
                <div className="w-16 h-1 bg-slate-600 rounded-b-md"></div>
              </div>
              {/* Soft desk shadow */}
              <div className="mx-auto w-[270px] sm:w-[340px] h-4 bg-slate-900/15 rounded-full filter blur-md mt-1"></div>

              {/* Floating Tech Badges (matching reference image layout) */}
              
              {/* 1. React Badge (Top-Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-2 -left-2 sm:left-2 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14"
                title="React.js"
              >
                <svg viewBox="0 0 115.3 100" className="w-7 h-7 sm:w-8 sm:h-8">
                  <ellipse cx="57.6" cy="50" rx="14.8" ry="46.5" fill="none" stroke="#00d8ff" strokeWidth="6" transform="rotate(30 57.6 50)"/>
                  <ellipse cx="57.6" cy="50" rx="14.8" ry="46.5" fill="none" stroke="#00d8ff" strokeWidth="6" transform="rotate(90 57.6 50)"/>
                  <ellipse cx="57.6" cy="50" rx="14.8" ry="46.5" fill="none" stroke="#00d8ff" strokeWidth="6" transform="rotate(150 57.6 50)"/>
                  <circle cx="57.6" cy="50" r="9" fill="#00d8ff"/>
                </svg>
              </motion.div>

              {/* 2. Node.js / JavaScript Badge (Top-Center) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14"
                title="JavaScript & Node.js"
              >
                <div className="w-8 h-8 rounded-lg bg-[#f7df1e] flex items-end justify-end p-0.5 text-slate-900 font-bold font-mono text-xs">
                  JS
                </div>
              </motion.div>

              {/* 3. Python Badge (Top-Right) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-2 right-1 sm:right-4 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14"
                title="Python"
              >
                <div className="w-8 h-8 flex items-center justify-center font-bold text-base">
                  🐍
                </div>
              </motion.div>

              {/* 4. Android Robot Badge (Right) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute top-24 -right-3 sm:-right-4 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14"
                title="Android Development (Kotlin & Jetpack Compose)"
              >
                <div className="w-8 h-8 rounded-full bg-lime-500 flex items-center justify-center text-white font-bold text-xs shadow-inner">
                  🤖
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
