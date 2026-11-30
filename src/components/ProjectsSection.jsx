import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { ExternalLink, ArrowRight, Smartphone, Cloud, ShoppingCart, Laptop } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { motion } from 'framer-motion';

export const ProjectsSection = () => {
  const { projects } = siteConfig;

  return (
    <section id="projects" className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (matching reference image) */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-lime-400 rounded-full"></span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              My Projects
            </h2>
          </div>

          <a
            href="https://github.com/rajveer6204?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-800 hover:text-lime-700 transition-colors group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 text-lime-600 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* 4 Projects Grid (matching reference mockup) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* ================= PROJECT 1: NearNest ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl p-5 border border-lime-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Card Header & Icon */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-lime-100 text-lime-700 flex items-center justify-center font-bold">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-950 group-hover:text-lime-700 transition-colors">
                    NearNest
                  </h3>
                  <p className="text-[11px] font-semibold text-lime-600">Need It. Get It Nearby.</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Community-based Android app for nearby essentials, sharing and convenience.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Kotlin</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Jetpack Compose</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Firebase</span>
              </div>
            </div>

            {/* Mobile Visual Mockup */}
            <div className="w-full h-32 bg-gradient-to-b from-lime-50 to-lime-100/60 rounded-2xl p-2 flex items-center justify-center mb-4 overflow-hidden border border-lime-150">
              <div className="w-20 h-28 bg-slate-900 rounded-xl p-1 shadow-md border-2 border-slate-700 flex flex-col">
                <div className="w-4 h-1 bg-slate-700 rounded-full mx-auto mb-1"></div>
                <div className="w-full flex-1 bg-slate-950 rounded-lg p-1.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[6px] text-lime-400 font-bold">
                    <span>NearNest</span>
                    <span>📍</span>
                  </div>
                  <div className="space-y-1">
                    <div className="w-full h-2 bg-lime-400/30 rounded-xs"></div>
                    <div className="w-3/4 h-2 bg-lime-400/20 rounded-xs"></div>
                  </div>
                  <div className="w-full py-0.5 bg-lime-400 text-slate-950 text-[6px] text-center font-bold rounded-xs">
                    Get Nearby
                  </div>
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold">
              <a
                href="https://nearnest-website.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-800 hover:text-lime-700"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3 h-3 text-lime-600" />
              </a>
              <a
                href="https://github.com/rajveer6204"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-800 hover:text-lime-700"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-lime-600" />
              </a>
            </div>
          </motion.div>

          {/* ================= PROJECT 2: Sky Vault ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="bg-white rounded-3xl p-5 border border-lime-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                  <Cloud className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-950 group-hover:text-sky-600 transition-colors">
                    Sky Vault
                  </h3>
                  <p className="text-[11px] font-semibold text-sky-600">A Secure Mini Cloud File Storage System.</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Secure cloud storage with Firebase and Supabase authentication &amp; file controls.
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Firebase</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Supabase</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Web</span>
              </div>
            </div>

            {/* Cloud Illustration Visual */}
            <div className="w-full h-32 bg-gradient-to-b from-sky-50 to-sky-100/60 rounded-2xl p-2 flex items-center justify-center mb-4 overflow-hidden border border-sky-150">
              <div className="flex flex-col items-center">
                <div className="w-16 h-10 bg-sky-400 rounded-2xl flex items-center justify-center text-white shadow-md relative">
                  <span className="text-lg">☁️</span>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-slate-900 rounded-full flex items-center justify-center text-[10px]">
                    🔒
                  </div>
                </div>
                <div className="flex gap-1.5 mt-2">
                  <div className="w-6 h-3 bg-slate-800 rounded-xs flex items-center justify-center">
                    <span className="w-1 h-1 bg-sky-400 rounded-full animate-ping"></span>
                  </div>
                  <div className="w-6 h-3 bg-slate-800 rounded-xs flex items-center justify-center">
                    <span className="w-1 h-1 bg-lime-400 rounded-full"></span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold">
              <a
                href="https://sky-vault-three.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-800 hover:text-sky-600"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3 h-3 text-sky-500" />
              </a>
              <a
                href="https://github.com/rajveer6204"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-800 hover:text-sky-600"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-sky-500" />
              </a>
            </div>
          </motion.div>

          {/* ================= PROJECT 3: amazon Clone ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="bg-white rounded-3xl p-5 border border-lime-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-950 group-hover:text-amber-600 transition-colors">
                    amazon Clone
                  </h3>
                  <p className="text-[11px] font-semibold text-amber-600">E-Commerce Frontend</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Frontend clone of Amazon shopping website featuring search, cart, and categorized product boxes.
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">HTML</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">CSS</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">JavaScript</span>
              </div>
            </div>

            {/* Amazon Laptop Mockup */}
            <div className="w-full h-32 bg-gradient-to-b from-amber-50 to-amber-100/60 rounded-2xl p-2 flex items-center justify-center mb-4 overflow-hidden border border-amber-150 relative">
              <div className="w-24 h-16 bg-slate-900 rounded-t-lg p-1 flex flex-col justify-between shadow-md">
                <div className="w-full h-3 bg-slate-800 rounded-xs flex items-center px-1">
                  <span className="text-[5px] text-amber-400 font-bold">amazon</span>
                </div>
                <div className="grid grid-cols-2 gap-1 p-0.5">
                  <div className="h-4 bg-amber-200/40 rounded-xs"></div>
                  <div className="h-4 bg-amber-200/40 rounded-xs"></div>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 w-6 h-6 bg-amber-700/80 rounded-xs shadow-sm flex items-center justify-center text-[10px]">
                📦
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold">
              <a
                href="https://amazon-clone-rajveer.onrender.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-800 hover:text-amber-600"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3 h-3 text-amber-500" />
              </a>
              <span className="text-slate-400 text-[11px]">Static Clone</span>
            </div>
          </motion.div>

          {/* ================= PROJECT 4: Developer Portfolio ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="bg-white rounded-3xl p-5 border border-lime-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-lime-100 text-lime-700 flex items-center justify-center font-bold">
                  <Laptop className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-950 group-hover:text-lime-700 transition-colors">
                    Developer Portfolio
                  </h3>
                  <p className="text-[11px] font-semibold text-lime-600">This Website</p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                My personal developer portfolio website engineered with React, Vite, and Tailwind CSS.
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">React</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Tailwind CSS</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-medium text-slate-700">Vite</span>
              </div>
            </div>

            {/* Laptop Preview of Portfolio */}
            <div className="w-full h-32 bg-gradient-to-b from-lime-50 to-lime-100/60 rounded-2xl p-2 flex items-center justify-center mb-4 overflow-hidden border border-lime-150">
              <div className="w-24 h-16 bg-slate-900 rounded-t-lg p-1 flex flex-col justify-between shadow-md border border-slate-700">
                <div className="w-full flex justify-between items-center px-1">
                  <span className="text-[6px] text-lime-400 font-bold">&lt;R/&gt;</span>
                  <div className="w-2 h-1 bg-lime-400 rounded-xs"></div>
                </div>
                <div className="text-center font-mono text-[8px] text-lime-400 font-extrabold">
                  Rajveer.dev
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-xs"></div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold">
              <a
                href="#home"
                className="inline-flex items-center gap-1 text-slate-800 hover:text-lime-700"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3 h-3 text-lime-600" />
              </a>
              <a
                href="https://github.com/rajveer6204"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-slate-800 hover:text-lime-700"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-lime-600" />
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
