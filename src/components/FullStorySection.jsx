import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, Eye } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const FullStorySection = ({ onOpenResume }) => {
  const shouldReduceMotion = useReducedMotion();
  const { personalInfo, projects } = siteConfig;

  return (
    <section id="full-story" className="py-16 sm:py-24 border-t border-white/5 bg-[#0a0a10] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914] mb-1">
          THE SCREENPLAY
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide mb-8">
          THE FULL STORY
        </h2>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="bg-[#121218] border border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl"
        >
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
            <div>
              <h3 className="font-display text-2xl sm:text-4xl text-[#F5F5F1] tracking-wide">
                {personalInfo.name.toUpperCase()}
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                {personalInfo.title} • {personalInfo.education} • {personalInfo.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-[#F5F5F1] text-xs font-semibold border border-white/15 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Resume PDF</span>
              </button>
              <a
                href={personalInfo.resumeUrl}
                download="Rajveer_Singh_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#E50914] hover:bg-[#f6121d] text-white text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Two-Column Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#E50914] mb-3">
                  Education
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#07070b] border border-white/10">
                    <p className="text-sm font-bold text-[#F5F5F1]">{personalInfo.education}</p>
                    <p className="text-xs text-[#A1A1AA] mt-1">2024 – Present</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#07070b] border border-white/10">
                    <p className="text-sm font-bold text-[#F5F5F1]">{personalInfo.previousEducation}</p>
                    <p className="text-xs text-[#A1A1AA] mt-1">2019 – 2022</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#E50914] mb-3">
                  Key Productions
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#A1A1AA]">
                  {projects.map((p) => (
                    <li key={p.id} className="flex items-start gap-2">
                      <span className="text-[#E50914] font-bold">▸</span>
                      <span>
                        <strong className="text-[#F5F5F1]">{p.title}</strong> — {p.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Metadata Panel */}
            <div className="lg:col-span-4 bg-[#07070b] border border-white/10 rounded-xl p-5 space-y-4 h-fit">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA]">
                  Primary Focus
                </span>
                <p className="text-sm font-semibold text-[#F5F5F1] mt-0.5">
                  Full Stack Web (MERN) &amp; Core Programming
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA]">
                  Languages
                </span>
                <p className="text-sm font-semibold text-[#F5F5F1] mt-0.5">
                  Java, C++, JavaScript, HTML, CSS
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA]">
                  Databases
                </span>
                <p className="text-sm font-semibold text-[#F5F5F1] mt-0.5">
                  MongoDB, SQL, Supabase
                </p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA]">
                  Availability
                </span>
                <p className="text-sm font-semibold text-emerald-400 mt-0.5">
                  Open for Internships &amp; SDE Roles
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
