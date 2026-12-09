import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Info } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { ProjectPoster } from './ProjectPoster';
import { siteConfig } from '../config/siteConfig';

export const ProjectsSection = ({ onSelectProject }) => {
  const shouldReduceMotion = useReducedMotion();
  const { projects } = siteConfig;
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Android App', 'Cloud Web App', 'Full Stack Web', 'Frontend'];

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-white/5 bg-[#07070b] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914] mb-1">
              ORIGINALS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide">
              PROJECT SHOWCASE
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] ${
                  selectedCategory === cat
                    ? 'bg-[#E50914] text-white'
                    : 'bg-[#121218] text-[#A1A1AA] hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontally scrollable rail on mobile, 4-col grid on desktop */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 hide-scrollbar snap-x snap-mandatory">
          {filtered.map((project, idx) => {
            const targetUrl = project.liveUrl || project.githubUrl;
            const openProject = () => {
              if (targetUrl) {
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
              }
            };

            return (
              <motion.article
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
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={shouldReduceMotion ? {} : { y: -6 }}
                className="snap-start shrink-0 w-[82vw] sm:w-[320px] md:w-auto group bg-[#121218] hover:bg-[#1a1a22] border border-white/10 hover:border-[#E50914]/65 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-lg cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
              >
              <div>
                <ProjectPoster project={project} />

                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#F5F5F1] mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#E50914] mb-2.5">
                    {project.tagline}
                  </p>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-[10px] font-medium text-[#F5F5F1]/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#0b0b10] border-t border-white/10 flex items-center justify-between gap-2">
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
                      className="p-1.5 rounded-md bg-white/5 hover:bg-[#E50914] text-[#F5F5F1] transition-colors"
                      aria-label={`${project.title} Live Demo`}
                      title="Live Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-md bg-white/5 hover:bg-white/20 text-[#F5F5F1] transition-colors"
                    aria-label={`${project.title} GitHub`}
                    title="GitHub"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
