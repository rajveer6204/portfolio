import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FileText, Download, Eye, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const ResumeSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { personalInfo } = siteConfig;
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    if (!viewerOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setViewerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [viewerOpen]);

  return (
    <section id="resume" className="py-16 sm:py-24 border-t border-white/5 bg-[#0E0E13] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="bg-[#141418] border border-white/10 rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="flex items-start gap-4 sm:gap-5 max-w-2xl">
            <div className="w-14 h-14 rounded-2xl bg-[#E50914]/15 border border-[#E50914]/40 text-[#E50914] flex items-center justify-center shrink-0">
              <FileText className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914] mb-1">
                OFFICIAL CREDENTIALS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#F5F5F1] tracking-wide mb-2">
                RESUME &amp; SUMMARY
              </h2>
              <p className="text-sm text-[#A3A3AD] leading-relaxed">
                Preview or download my single-page ATS-friendly PDF resume covering my B.Tech CSE education,
                Diploma in Mechanical Engineering, full-stack &amp; Android tech stack, and shipped projects.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-white/10 hover:bg-white/20 text-[#F5F5F1] text-sm font-semibold border border-white/15 transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
            >
              <Eye className="w-4 h-4" />
              <span>View Resume</span>
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Rajveer_Singh_Resume.pdf"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#E50914] hover:bg-[#f6121d] text-white text-sm font-bold transition-all shadow-[0_6px_20px_rgba(229,9,20,0.35)] focus:outline-hidden focus:ring-2 focus:ring-white"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Responsive PDF Viewer Modal */}
      {viewerOpen && (
        <div
          className="fixed inset-0 z-[85] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setViewerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[86vh] bg-[#141418] border border-white/15 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="px-4 sm:px-6 py-3.5 bg-[#1C1C22] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#E50914]" />
                <span className="text-sm font-bold text-[#F5F5F1]">Rajveer_Singh_Resume.pdf</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resumeUrl}
                  download="Rajveer_Singh_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#E50914] hover:bg-[#f6121d] text-white text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setViewerOpen(false)}
                  className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  aria-label="Close Resume Preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#0B0B0F] relative">
              <iframe
                src={personalInfo.resumeUrl}
                title="Rajveer Singh Resume PDF"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
