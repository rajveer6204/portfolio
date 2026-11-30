import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './Logo';
import { siteConfig } from '../config/siteConfig';
import { ArrowDown, Menu, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isClickingRef = useRef(false);

  const navItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Journey', href: '#journey', id: 'journey' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  // 1. Detect background scroll to add glassmorphism shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. High-performance IntersectionObserver to track visible section without layout shift or lag
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const observerOptions = {
      root: null,
      // Target the viewport area below the sticky navbar
      rootMargin: '-25% 0px -55% 0px',
      threshold: [0, 0.2, 0.5]
    };

    const observer = new IntersectionObserver((entries) => {
      // Don't override active item if user just clicked a link and page is smooth-scrolling
      if (isClickingRef.current) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 3. Smooth programmatic scroll accounting for the 80px sticky navbar
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setActiveSection(targetId);
    setMobileMenuOpen(false);

    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    isClickingRef.current = true;
    
    // Navbar height offset is 80px
    const navbarOffset = 80;
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

    window.scrollTo({
      top: targetId === 'home' ? 0 : Math.max(0, offsetPosition),
      behavior: 'smooth'
    });

    // Reset click lock after smooth scroll settles
    setTimeout(() => {
      isClickingRef.current = false;
    }, 850);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 backdrop-blur-md shadow-xs border-b border-lime-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo (Links to Top/Home) */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="focus:outline-hidden focus:ring-2 focus:ring-lime-400 rounded-lg"
          aria-label="Rajveer's portfolio home"
        >
          <Logo />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2" aria-label="Main Navigation">
          <ul className="flex items-center gap-1.5 lg:gap-2 list-none m-0 p-0">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-block px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200 select-none focus:outline-hidden focus:ring-2 focus:ring-lime-400 ${
                      isActive
                        ? 'bg-lime-300 text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-lime-100/60'
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Action Icons & Resume Button */}
        <div className="hidden sm:flex items-center gap-3">
          {/* GitHub Icon */}
          <a
            href={siteConfig.personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-slate-700 hover:text-slate-950 hover:bg-lime-100/60 rounded-full transition-colors focus:outline-hidden focus:ring-2 focus:ring-lime-400"
            aria-label="GitHub Profile"
            title="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
          </a>

          {/* LinkedIn Icon */}
          <a
            href={siteConfig.personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-slate-700 hover:text-slate-950 hover:bg-lime-100/60 rounded-full transition-colors focus:outline-hidden focus:ring-2 focus:ring-lime-400"
            aria-label="LinkedIn Profile"
            title="LinkedIn Profile"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>

          {/* Download Resume Button */}
          <a
            href={siteConfig.personalInfo.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-lime-400 hover:bg-lime-500 text-slate-950 text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 shadow-sm shadow-lime-300/60 hover:shadow-md hover:shadow-lime-400/40 focus:outline-hidden focus:ring-2 focus:ring-lime-400"
          >
            <span>Download Resume</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-800 rounded-lg hover:bg-lime-100/60 focus:outline-hidden focus:ring-2 focus:ring-lime-400 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown with Smooth Transitions */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden bg-white/95 backdrop-blur-lg border-b border-lime-100 px-6 py-5 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200"
          aria-label="Mobile Navigation"
        >
          <ul className="flex flex-col gap-2 list-none m-0 p-0">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-4 py-2 text-base font-semibold rounded-xl transition-colors ${
                      isActive
                        ? 'bg-lime-300 text-slate-950 font-bold'
                        : 'text-slate-700 hover:bg-lime-50'
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <a
                href={siteConfig.personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-700 hover:text-slate-950 hover:bg-lime-100/60 rounded-full"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={siteConfig.personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-700 hover:text-slate-950 hover:bg-lime-100/60 rounded-full"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>

            <a
              href={siteConfig.personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-lime-400 text-slate-950 text-xs font-semibold px-4 py-2 rounded-full shadow-xs"
            >
              <span>Download Resume</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
