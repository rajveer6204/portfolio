import React, { useEffect } from 'react';
import { FileText, Download, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const ResumeModal = ({ isOpen, onClose }) => {
  const { personalInfo } = siteConfig;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[85] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume PDF Preview"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl h-[86vh] bg-[#121218] border border-white/15 rounded-2xl overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="px-4 sm:px-6 py-3.5 bg-[#1a1a22] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#E50914]" />
            <span className="text-sm font-bold text-[#F5F5F1]">Rajveer_Singh_Resume.pdf</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              download="Rajveer_Singh_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#E50914] hover:bg-[#f6121d] text-white text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              aria-label="Close Resume Preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#07070b]">
          <iframe
            src={personalInfo.resumeUrl}
            title="Rajveer Singh Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
