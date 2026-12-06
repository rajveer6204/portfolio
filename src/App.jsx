import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import { siteConfig } from './config/siteConfig';
import { OpeningIntro } from './components/OpeningIntro';
import { ProfileSelector } from './components/ProfileSelector';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ContinueExploring } from './components/ContinueExploring';
import { FullStorySection } from './components/FullStorySection';
import { AchievementsSection } from './components/AchievementsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TopPicksSection } from './components/TopPicksSection';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    return sessionStorage.getItem('portfolio_intro_seen') !== 'true';
  });

  const [selectedProfile, setSelectedProfile] = useState(() => {
    const savedId = sessionStorage.getItem('portfolio_profile');
    return siteConfig.profiles.find((p) => p.id === savedId) || null;
  });

  const [activeProject, setActiveProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleIntroComplete = () => {
    sessionStorage.setItem('portfolio_intro_seen', 'true');
    setShowIntro(false);
  };

  const handleSelectProfile = (profile) => {
    sessionStorage.setItem('portfolio_profile', profile.id);
    setSelectedProfile(profile);

    setTimeout(() => {
      if (profile.targetSection && profile.targetSection !== 'home') {
        const el = document.getElementById(profile.targetSection);
        if (el) {
          const top = el.getBoundingClientRect().top + window.pageYOffset - 76;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 120);
  };

  const handleSwitchProfile = () => {
    sessionStorage.removeItem('portfolio_profile');
    setSelectedProfile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-[#07070b] text-[#F5F5F1] selection:bg-[#E50914] selection:text-white flex flex-col">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {showIntro && <OpeningIntro key="intro" onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {!showIntro && !selectedProfile && (
        <ProfileSelector onSelectProfile={handleSelectProfile} />
      )}

      {!showIntro && selectedProfile && (
        <>
          <Navbar
            activeProfile={selectedProfile}
            onSwitchProfile={handleSwitchProfile}
            onOpenResume={() => setResumeOpen(true)}
          />

          <main className="flex-1">
            <Hero
              onReplayIntro={() => setShowIntro(true)}
              onOpenResume={() => setResumeOpen(true)}
            />
            <ContinueExploring />
            <FullStorySection onOpenResume={() => setResumeOpen(true)} />
            <AchievementsSection />
            <SkillsSection />
            <ProjectsSection onSelectProject={setActiveProject} />
            <TopPicksSection onSelectProject={setActiveProject} />
            <AboutSection />
            <JourneySection />
            <Contact />
          </main>

          <Footer />

          {activeProject && (
            <Suspense fallback={null}>
              <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
            </Suspense>
          )}

          <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
        </>
      )}
    </div>
  );
}

export default App;
