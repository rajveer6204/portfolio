import React from 'react';
import { Icon } from './Icons';
import { journeyTimeline } from '../data/portfolioData';

export const Experience = () => {
  return (
    <section className="section-container" id="journey">
      <div className="section-header">
        <span className="section-badge">Growth &amp; Milestones</span>
        <h2 className="section-title">My Developer Journey</h2>
        <p className="section-subtitle">
          How I evolved from learning core web technologies to engineering modern React applications.
        </p>
      </div>

      <div className="timeline-container">
        <div className="timeline-spine"></div>

        {journeyTimeline.map((item, index) => (
          <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-dot">
              <span className="dot-inner"></span>
            </div>

            <div className="timeline-content-card">
              <div className="timeline-badge-row">
                <span className="timeline-year">{item.year}</span>
                <span className="timeline-subtitle">{item.subtitle}</span>
              </div>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
