import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { ArrowUp, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';

export const Footer = () => {
  const { personalInfo } = siteConfig;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="py-8 bg-white border-t border-slate-100 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Dynamic Copyright */}
        <p className="text-slate-600 font-medium">
          &copy; {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
        </p>

        {/* Right: Credits, Social Icons & Back to Top (matching reference image) */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-slate-500">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for developers</span>
          </div>

          <div className="h-4 w-px bg-slate-200"></div>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-950 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-950 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-950 transition-colors"
              aria-label="YouTube"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>

          <div className="h-4 w-px bg-slate-200"></div>

          {/* Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="p-1.5 rounded-lg border border-slate-200 hover:border-lime-400 hover:bg-lime-50 text-slate-700 transition-colors cursor-pointer"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-lime-600" />
          </button>
        </div>

      </div>
    </footer>
  );
};
