import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Info } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { siteConfig } from '../config/siteConfig';

export const TopPicksSection = ({ onSelectProject }) => {
  const shouldReduceMotion = useReducedMotion();
  const topPicks = siteConfig.projects.filter((p) => p.featured);

  return (
    <section id="top-picks" className="py-16 sm:py-24 border-t border-white/5 bg-[#0a0a10] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914] mb-1">
          FEATURED ORIGINALS
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide mb-8">
          RAJVEER&apos;S TOP PICKS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topPicks.map((project, idx) => {
            const targetUrl = project.liveUrl || project.githubUrl;
            const openProject = () => {
              if (targetUrl) {
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
              }
            };

            return (
              <motion.div
                key={project.id}
                role="link"
                tabIndex={0}
                aria-label={`Open ${project.title} website in new tab`}
                onClick={openProject}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject();
                  }
                }}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={shouldReduceMotion ? {} : { y: -6 }}
                className={`relative rounded-2xl bg-gradient-to-br ${project.posterGradient} border border-white/12 hover:border-[#E50914]/70 p-6 flex flex-col justify-between min-h-[260px] shadow-xl transition-all group overflow-hidden cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]`}
              >
              {/* Large Background Ranking Number */}
              <span
                aria-hidden="true"
                className="font-display text-8xl text-white/[0.06] group-hover:text-white/[0.12] absolute -bottom-3 right-3 select-none pointer-events-none transition-colors"
              >
                {project.rank}
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-sm bg-[#E50914] text-white text-[10px] font-extrabold tracking-widest uppercase">
                    {project.badge}
                  </span>
                  <span className="text-xs font-mono-code text-white/70">{project.category}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-[#F5F5F1] mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-semibold text-white/80 mb-3">{project.tagline}</p>
                <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5F5F1] hover:text-[#E50914] transition-colors cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>View Details</span>
                </button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-md bg-white/10 hover:bg-[#E50914] text-white transition-colors"
                      aria-label={`${project.title} Live Demo`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-md bg-white/10 hover:bg-white/25 text-white transition-colors"
                    aria-label={`${project.title} GitHub`}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
