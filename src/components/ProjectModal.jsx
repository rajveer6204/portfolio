import React, { useEffect } from 'react';
import { Icon } from './Icons';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project modal"
        >
          <Icon name="x" size={20} />
        </button>

        <div className="modal-media-wrapper">
          <img
            src={project.image}
            alt={project.title}
            className="modal-project-img"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="modal-category-badge">{project.category}</div>
        </div>

        <div className="modal-body">
          <div className="modal-header-meta">
            <h3 className="modal-title">{project.title}</h3>
            <span className="modal-date">{project.date}</span>
          </div>

          <p className="modal-tagline">{project.tagline}</p>

          <div className="modal-tags-list">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-badge">
                {tag}
              </span>
            ))}
          </div>

          <div className="modal-section">
            <h4 className="modal-subheading">Project Overview</h4>
            <p className="modal-description">{project.description}</p>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="modal-section">
              <h4 className="modal-subheading">Key Highlights &amp; Architecture</h4>
              <ul className="modal-highlights-list">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>
                    <span className="highlight-icon">
                      <Icon name="check" size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-footer-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Icon name="github" size={18} />
              <span>View Repository / Code</span>
            </a>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
