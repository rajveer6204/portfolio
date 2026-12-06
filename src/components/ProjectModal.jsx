import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { ProjectPoster } from './ProjectPoster';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#141418] border border-white/15 rounded-2xl overflow-hidden shadow-2xl my-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/70 hover:bg-[#E50914] text-white border border-white/15 transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-white"
          aria-label="Close project details"
        >
          <X className="w-4 h-4" />
        </button>

        <ProjectPoster project={project} />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F1]">
              {project.title}
            </h3>
            <span className="text-xs font-semibold text-[#A3A3AD]">{project.year}</span>
          </div>

          <p className="text-sm font-semibold text-[#E50914] mb-4">{project.tagline}</p>

          <p className="text-sm text-[#A3A3AD] leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Key Highlights */}
          {project.highlights?.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5F5F1] mb-3">
                Key Highlights
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A3A3AD]">
                    <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mb-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5F5F1] mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-[#F5F5F1]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E50914] hover:bg-[#f6121d] text-white text-sm font-bold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Website</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/20 text-[#F5F5F1] text-sm font-semibold border border-white/15 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
