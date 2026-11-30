import React, { useState } from 'react';
import { Icon } from './Icons';
import { skillsData } from '../data/portfolioData';

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skillsData.map((cat) => cat.category)];

  const filteredCategories =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((cat) => cat.category === activeCategory);

  const learningList = [
    { name: 'TypeScript', tag: 'Type Safety' },
    { name: 'Next.js', tag: 'Fullstack / SSR' },
    { name: 'Tailwind CSS', tag: 'Utility-first' },
    { name: 'REST & GraphQL', tag: 'API Architectures' }
  ];

  return (
    <section className="section-container" id="skills">
      <div className="section-header">
        <span className="section-badge">Technical Expertise</span>
        <h2 className="section-title">Skills &amp; Tech Stack</h2>
        <p className="section-subtitle">
          The languages, libraries, and developer tools I rely on to turn concepts into real-world software.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Groups */}
      <div className="skills-content-wrapper">
        {filteredCategories.map((group) => (
          <div key={group.category} className="skill-group-card">
            <h3 className="group-title">{group.category}</h3>
            <div className="skills-grid">
              {group.skills.map((skill) => (
                <div key={skill.name} className="skill-item-card">
                  <div className="skill-item-header">
                    <div className="skill-icon-pill">
                      <Icon name={skill.icon} size={20} />
                    </div>
                    <div className="skill-meta">
                      <h4 className="skill-name">{skill.name}</h4>
                      <span className="skill-highlight">{skill.highlight}</span>
                    </div>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Exploring / Continuous Learning Banner */}
      <div className="learning-banner">
        <div className="learning-header">
          <div className="learning-icon">
            <Icon name="sparkles" size={20} />
          </div>
          <div>
            <h4 className="learning-title">Always Expanding Horizons</h4>
            <p className="learning-desc">Technologies I am actively exploring and sharpening right now:</p>
          </div>
        </div>
        <div className="learning-tags">
          {learningList.map((item) => (
            <div key={item.name} className="learning-tag">
              <span className="tech-name">{item.name}</span>
              <span className="tech-tag">{item.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
