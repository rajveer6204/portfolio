import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { siteConfig } from '../config/siteConfig';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = () => {
  const { personalInfo, seriesMeta } = siteConfig;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 bg-[#08080B] border-t border-white/10 text-xs text-[#A3A3AD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-display text-lg text-[#F5F5F1] tracking-wider">
            {seriesMeta.brandTitle}: <span className="text-[#E50914]">{seriesMeta.brandSubtitle}</span>
          </span>
          <span>
            &copy; {CURRENT_YEAR} Rajveer Singh. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-md bg-white/5 hover:bg-white/15 text-[#F5F5F1] transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-md bg-white/5 hover:bg-white/15 text-[#F5F5F1] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white/5 hover:bg-[#E50914] text-[#F5F5F1] border border-white/10 transition-colors cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
            aria-label="Back to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
