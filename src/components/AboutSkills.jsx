import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { ArrowRight, Code2, Server, Database, Wrench, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export const AboutSkills = () => {
  const { personalInfo, skills } = siteConfig;

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* ===================== ABOUT ME CARD (id="about") ===================== */}
          <motion.div
            id="about"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-lime-200/70 shadow-sm flex flex-col justify-between scroll-mt-24"
          >
            <div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                
                {/* 3D Developer Avatar with Black Hoodie & Green 'R' Logo */}
                <div className="relative shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-lime-200 to-lime-50 p-1 shadow-inner flex items-center justify-center overflow-hidden border-2 border-lime-300/50">
                    {/* SVG Stylized Developer Avatar */}
                    <svg viewBox="0 0 120 120" className="w-full h-full">
                      {/* Background aura */}
                      <circle cx="60" cy="60" r="58" fill="#ecfccb" />
                      
                      {/* Hoodie body */}
                      <path d="M20 115 C20 85 40 75 60 75 C80 75 100 85 100 115 Z" fill="#0f172a" />
                      {/* Hoodie zipper/v-neck */}
                      <path d="M54 75 L60 90 L66 75 Z" fill="#334155" />
                      {/* Green 'R' on Hoodie chest */}
                      <text x="60" y="103" textAnchor="middle" fill="#84cc16" fontWeight="bold" fontSize="12" fontFamily="sans-serif">
                        R
                      </text>

                      {/* Head & Neck */}
                      <rect x="52" y="65" width="16" height="15" rx="4" fill="#fcd34d" />
                      <ellipse cx="60" cy="50" rx="22" ry="24" fill="#fde68a" />
                      
                      {/* Modern Hair */}
                      <path d="M38 48 C36 32 44 24 60 24 C76 24 84 32 82 48 C80 44 76 38 72 38 C68 38 64 42 60 40 C56 42 50 36 46 38 C42 40 40 44 38 48 Z" fill="#1e293b" />
                      
                      {/* Glasses */}
                      <rect x="44" y="44" width="13" height="9" rx="3" fill="none" stroke="#0f172a" strokeWidth="2.5" />
                      <rect x="63" y="44" width="13" height="9" rx="3" fill="none" stroke="#0f172a" strokeWidth="2.5" />
                      <line x1="57" y1="48" x2="63" y2="48" stroke="#0f172a" strokeWidth="2.5" />
                      
                      {/* Eyes */}
                      <circle cx="50.5" cy="48.5" r="1.5" fill="#0f172a" />
                      <circle cx="69.5" cy="48.5" r="1.5" fill="#0f172a" />

                      {/* Friendly Smile */}
                      <path d="M53 59 Q60 65 67 59" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  {/* Status dot */}
                  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-lime-400 border-2 border-white shadow-xs"></span>
                </div>

                {/* About Heading */}
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                    <span className="w-1.5 h-6 bg-lime-400 rounded-full"></span>
                    <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">About Me</h2>
                  </div>
                  <p className="text-xs font-semibold text-lime-700 uppercase tracking-wider">
                    Full Stack &amp; Android Enthusiast
                  </p>
                </div>
              </div>

              {/* Bio Content */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                {personalInfo.bio}
              </p>
            </div>

            {/* Know More CTA Button */}
            <div>
              <a
                href="#journey"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 hover:border-slate-800 text-slate-800 font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4 text-lime-600" />
              </a>
            </div>
          </motion.div>

          {/* ===================== MY SKILLS CARD (id="skills") ===================== */}
          <motion.div
            id="skills"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-lime-200/70 shadow-sm flex flex-col justify-between scroll-mt-24"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="w-1.5 h-6 bg-lime-400 rounded-full"></span>
                <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">My Skills</h2>
              </div>

              {/* Grid of Skill Categories (matching reference mockup) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* 1. Frontend */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-lime-300 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                      5
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Frontend</h3>
                      <p className="text-[11px] text-slate-500 font-medium">HTML, CSS, JS</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold pl-12">
                    React, Tailwind
                  </p>
                </div>

                {/* 2. Backend */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-lime-300 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                      JS
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Backend</h3>
                      <p className="text-[11px] text-slate-500 font-medium">Node.js, Express</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold pl-12">
                    REST APIs
                  </p>
                </div>

                {/* 3. Programming Languages */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-lime-300 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Languages</h3>
                      <p className="text-[11px] text-slate-500 font-medium">Java, Python</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold pl-12">
                    Kotlin, F#
                  </p>
                </div>

                {/* 4. Database */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-lime-300 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Database</h3>
                      <p className="text-[11px] text-slate-500 font-medium">MongoDB, SQL</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold pl-12">
                    Firebase, Supabase
                  </p>
                </div>

                {/* 5. Tools */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-lime-300 transition-colors sm:col-span-2 lg:col-span-2">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Tools &amp; Environments</h3>
                      <p className="text-[11px] text-slate-500 font-medium">Git, GitHub, VS Code</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold pl-12">
                    Android Studio, IntelliJ IDEA
                  </p>
                </div>

              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-lime-400"></span>
                Always updating &amp; sharpening technical tools
              </span>
              <span className="font-semibold text-slate-700">Clean Code Focus</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
