import React from 'react';
import { Smartphone, Cloud, Film, Code2 } from 'lucide-react';

export const ProjectPoster = ({ project }) => {
  const renderIcon = () => {
    switch (project.id) {
      case 'nearnest':
        return <Smartphone className="w-10 h-10 text-emerald-400" />;
      case 'sky-vault':
        return <Cloud className="w-10 h-10 text-sky-400" />;
      case 'portfolio-series':
        return <Film className="w-10 h-10 text-[#E50914]" />;
      default:
        return <Code2 className="w-10 h-10 text-amber-400" />;
    }
  };

  return (
    <div
      className={`relative w-full h-44 sm:h-48 bg-gradient-to-br ${project.posterTheme} overflow-hidden flex flex-col justify-between p-4 border-b border-white/10`}
    >
      {/* Subtle geometric grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Top row: Badge + Year */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="px-2 py-0.5 rounded-sm bg-[#E50914] text-white text-[10px] font-extrabold tracking-widest uppercase">
          {project.badge}
        </span>
        <span className="text-[11px] font-mono-code text-white/70">{project.year}</span>
      </div>

      {/* Center visual emblem */}
      <div className="relative z-10 flex items-center justify-center my-auto">
        <div className="w-16 h-16 rounded-2xl bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
          {renderIcon()}
        </div>
      </div>

      {/* Bottom category label */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold text-white/80">
        <span>{project.category}</span>
        <span className="font-mono-code text-white/60">HD</span>
      </div>
    </div>
  );
};
