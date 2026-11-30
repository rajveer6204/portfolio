import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSkills } from './components/AboutSkills';
import { ProjectsSection } from './components/ProjectsSection';
import { JourneySection } from './components/JourneySection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#fcfdfa] text-slate-900 selection:bg-lime-300 selection:text-slate-950 flex flex-col font-sans">
      {/* Sticky Navbar with IntersectionObserver Active State */}
      <Navbar />

      {/* Main Sections with Unique IDs for Perfect Navigation */}
      <main className="flex-1">
        {/* 1. Home / Hero (id="home") */}
        <Hero />

        {/* 2 & 3. About Me (id="about") and My Skills (id="skills") */}
        <AboutSkills />

        {/* 4. Projects (id="projects") */}
        <ProjectsSection />

        {/* 5. Journey (id="journey") */}
        <JourneySection />

        {/* 6. Contact (id="contact") */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
