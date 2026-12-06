import React, { useState, Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Info } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { ProjectPoster } from './ProjectPoster';
import { siteConfig } from '../config/siteConfig';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

export const ProjectsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { projects } = siteConfig;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = ['All', 'Android App', 'Cloud Web App', 'Full Stack Web', 'Frontend Foundations'];

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-white/5 bg-[#0B0B0F] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E50914] mb-2">
              ORIGINAL SERIES
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F1] tracking-wide">
              FEATURED PROJECTS
            </h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] ${
                  selectedCategory === cat
                    ? 'bg-[#E50914] text-white'
                    : 'bg-[#141418] text-[#A3A3AD] hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Poster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              className="group bg-[#141418] hover:bg-[#1C1C22] border border-white/10 hover:border-[#E50914]/60 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-[0_14px_35px_rgba(229,9,20,0.16)]"
            >
              <div>
                <ProjectPoster project={project} />

                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#F5F5F1] group-hover:text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#E50914] mb-2.5">
                    {project.tagline}
                  </p>
                  <p className="text-xs text-[#A3A3AD] leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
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

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 bg-[#101014] border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5F5F1] hover:text-[#E50914] transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914] rounded-sm px-1"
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
                      className="p-1.5 rounded-md bg-white/5 hover:bg-[#E50914] text-[#F5F5F1] transition-colors"
                      aria-label={`${project.title} Live Website`}
                      title="Live Website"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-md bg-white/5 hover:bg-white/20 text-[#F5F5F1] transition-colors"
                    aria-label={`${project.title} GitHub Repository`}
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lazy-loaded Project Details Modal */}
      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        </Suspense>
      )}
    </section>
  );
};
