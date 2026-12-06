import React from 'react';
import { Play, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const ContinueExploring = () => {
  const { continueExploring } = siteConfig;

  const handleNavigate = (targetId) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 76;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <section className="py-8 sm:py-10 border-t border-white/5 bg-[#07070b]" aria-label="Continue Exploring">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm sm:text-base font-bold text-[#F5F5F1] tracking-wide">
            Continue Exploring
          </h2>
          <span className="text-xs text-[#A1A1AA] hidden sm:inline-flex items-center gap-1">
            Scroll horizontally <ChevronRight className="w-3.5 h-3.5 text-[#E50914]" />
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-3 hide-scrollbar snap-x snap-mandatory">
          {continueExploring.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.targetId)}
              className={`snap-start shrink-0 w-64 sm:w-72 text-left bg-gradient-to-br ${item.accent} border border-white/10 hover:border-[#E50914]/70 rounded-xl p-4 transition-all duration-300 group cursor-pointer hover:scale-[1.02] focus:outline-hidden focus:ring-2 focus:ring-[#E50914]`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-black/50 text-[#E50914]">
                  {item.tag}
                </span>
                <span className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#E50914] text-white flex items-center justify-center transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-extrabold text-[#F5F5F1] tracking-wide mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#A1A1AA] mb-4 line-clamp-2">{item.description}</p>

              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E50914] rounded-full"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
