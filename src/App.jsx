import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { siteConfig } from './config/siteConfig';
import { OpeningIntro } from './components/OpeningIntro';
import { ProfileSelector } from './components/ProfileSelector';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ContinueExploring } from './components/ContinueExploring';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ResumeSection } from './components/ResumeSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    return sessionStorage.getItem('portfolio_intro_seen') !== 'true';
  });

  const [selectedProfile, setSelectedProfile] = useState(() => {
    const savedId = sessionStorage.getItem('portfolio_profile');
    return siteConfig.profiles.find((p) => p.id === savedId) || null;
  });

  const handleIntroComplete = () => {
    sessionStorage.setItem('portfolio_intro_seen', 'true');
    setShowIntro(false);
  };

  const handleSelectProfile = (profile) => {
    sessionStorage.setItem('portfolio_profile', profile.id);
    setSelectedProfile(profile);

    // Smoothly scroll to the selected profile's target section after mounting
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

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-[#F5F5F1] selection:bg-[#E50914] selection:text-white flex flex-col">
      <CustomCursor />

      <AnimatePresence mode="wait">
        {showIntro && <OpeningIntro key="intro" onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {!showIntro && !selectedProfile && (
        <ProfileSelector onSelectProfile={handleSelectProfile} />
      )}

      {!showIntro && selectedProfile && (
        <>
          <Navbar activeProfile={selectedProfile} onSwitchProfile={handleSwitchProfile} />

          <main className="flex-1">
            <Hero onReplayIntro={handleReplayIntro} />
            <ContinueExploring />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <JourneySection />
            <AchievementsSection />
            <ResumeSection />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
