import React from 'react';
import { Icon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export const About = () => {
  const pillars = [
    {
      icon: 'smartphone',
      title: 'Mobile-First & Responsive',
      description: 'Designing layouts that automatically adapt effortlessly from mobile phones to high-resolution widescreen monitors.'
    },
    {
      icon: 'atom',
      title: 'Modern React Architecture',
      description: 'Creating modular, component-based architectures with state management, custom hooks, and clean lifecycle practices.'
    },
    {
      icon: 'zap',
      title: 'Performance & Fast Tooling',
      description: 'Utilizing Vite, modern bundling, and lightweight CSS to ensure snappy response times and instant feedback.'
    },
    {
      icon: 'sparkles',
      title: 'Pixel-Perfect Attention',
      description: 'Obsessed with subtle transitions, clean typography, accessible color contrast, and intuitive micro-interactions.'
    }
  ];

  return (
    <section className="section-container" id="about">
      <div className="section-header">
        <span className="section-badge">Get to know me</span>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Passionate about building intuitive, elegant interfaces and delivering robust web solutions.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-text-card">
          <div className="about-bio">
            {personalInfo.aboutDetailed.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-highlights-box">
            <h3 className="highlights-title">What I bring to the table:</h3>
            <ul className="highlights-list">
              <li>
                <span className="check-icon"><Icon name="check" size={16} /></span>
                <span>Proficiency in turning UI/UX design concepts into production-ready web interfaces.</span>
              </li>
              <li>
                <span className="check-icon"><Icon name="check" size={16} /></span>
                <span>Solid grounding in Vanilla JavaScript fundamentals before framework abstractions.</span>
              </li>
              <li>
                <span className="check-icon"><Icon name="check" size={16} /></span>
                <span>Proactive learner eager to solve real-world problems and collaborate with cross-functional teams.</span>
              </li>
            </ul>
          </div>

          <div className="about-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <Icon name="arrow-right" size={16} />
            </a>
            <a href="#contact" className="btn btn-outline">
              <span>Contact Directly</span>
              <Icon name="mail" size={16} />
            </a>
          </div>
        </div>

        <div className="about-pillars-grid">
          {pillars.map((pillar, index) => (
            <div key={index} className="pillar-card">
              <div className="pillar-icon-wrapper">
                <Icon name={pillar.icon} size={24} />
              </div>
              <h4 className="pillar-title">{pillar.title}</h4>
              <p className="pillar-desc">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
