import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Users, FileText } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', id: 'home' },
  { name: 'Full Story', id: 'full-story' },
  { name: 'Moments', id: 'top-moments' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'About', id: 'about' },
  { name: 'Journey', id: 'journey' },
  { name: 'Contact', id: 'contact' }
];

export const Navbar = ({ activeProfile, onSwitchProfile, onOpenResume }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isClickingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickingRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-22% 0px -60% 0px', threshold: [0, 0.25] }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setActiveSection(targetId);
    setMobileMenuOpen(false);

    const el = document.getElementById(targetId);
    if (!el) return;

    isClickingRef.current = true;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 76;

    window.scrollTo({
      top: targetId === 'home' ? 0 : Math.max(0, top),
      behavior: 'smooth'
    });

    setTimeout(() => {
      isClickingRef.current = false;
    }, 800);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#07070b]/92 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.7)]'
          : 'bg-gradient-to-b from-[#07070b]/90 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2 focus:outline-hidden focus:ring-2 focus:ring-[#E50914] rounded-md px-1"
          aria-label="Rajveer Singh Home"
        >
          <span className="font-display text-2xl sm:text-3xl text-[#E50914] tracking-wider leading-none">
            R
          </span>
          <span className="text-[11px] font-extrabold tracking-[0.26em] text-[#F5F5F1] uppercase">
            SERIES
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          <ul className="flex items-center gap-1 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3 py-1.5 text-xs xl:text-sm font-medium rounded-md transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#E50914] ${
                      isActive ? 'text-white font-semibold' : 'text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-[#E50914] rounded-full shadow-[0_0_8px_#E50914]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onSwitchProfile}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium text-[#F5F5F1] transition-colors cursor-pointer"
            title="Switch Profile"
          >
            <Users className="w-3.5 h-3.5 text-[#E50914]" />
            <span>{activeProfile?.name || 'Developer'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#E50914] hover:bg-[#f6121d] text-white text-xs font-semibold transition-all shadow-[0_4px_15px_rgba(229,9,20,0.35)] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-[#F5F5F1] hover:bg-white/10 focus:outline-hidden focus:ring-2 focus:ring-[#E50914] cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="lg:hidden bg-[#121218]/98 backdrop-blur-xl border-b border-white/10 px-4 py-4 shadow-2xl"
          aria-label="Mobile Navigation"
        >
          <ul className="grid grid-cols-2 gap-2 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E50914] text-white font-semibold'
                        : 'bg-white/5 text-[#A1A1AA] hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSwitchProfile();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 text-xs font-medium text-[#F5F5F1] border border-white/10"
            >
              <Users className="w-3.5 h-3.5 text-[#E50914]" />
              <span>Switch Profile</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E50914] text-white text-xs font-semibold"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
