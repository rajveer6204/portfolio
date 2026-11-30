import React, { useState } from 'react';
import { Icon } from './Icons';
import { projectsData } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Web Applications', 'UI Clones', 'UI Components'];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section className="section-container" id="projects">
      <div className="section-header">
        <span className="section-badge">Featured Work</span>
        <h2 className="section-title">Projects Showcase</h2>
        <p className="section-subtitle">
          A collection of projects demonstrating my journey, attention to detail, and frontend problem solving.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tab-btn ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-media">
              <img
                src={project.image}
                alt={project.title}
                className="project-thumbnail"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="project-overlay">
                <button
                  type="button"
                  className="btn btn-sm btn-glass"
                  onClick={() => setSelectedProject(project)}
                >
                  <Icon name="sparkles" size={16} />
                  <span>Quick View</span>
                </button>
              </div>
              <span className="project-tag-pill">{project.category}</span>
            </div>

            <div className="project-content">
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-tagline">{project.tagline}</p>

              <div className="project-tags-cloud">
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="tech-badge">
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="tech-badge more-badge">+{project.tags.length - 4}</span>
                )}
              </div>

              <div className="project-card-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setSelectedProject(project)}
                >
                  <span>Project Details</span>
                  <Icon name="arrow-right" size={14} />
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-icon-link"
                  title="View Source on GitHub"
                  aria-label="View Source on GitHub"
                >
                  <Icon name="github" size={18} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
