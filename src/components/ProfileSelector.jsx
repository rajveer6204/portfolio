import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layers, Compass, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const ProfileSelector = ({ onSelectProfile }) => {
  const shouldReduceMotion = useReducedMotion();
  const { profiles, seriesMeta } = siteConfig;

  const getProfileIcon = (id) => {
    switch (id) {
      case 'developer':
        return <Code2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
      case 'projects':
        return <Layers className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
      case 'journey':
        return <Compass className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
      default:
        return <Code2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      className="min-h-screen bg-[#0B0B0F] flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden"
    >
      {/* Subtle top-bottom vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.12)_0%,transparent_55%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E50914] mb-2">
          {seriesMeta.brandTitle}: {seriesMeta.brandSubtitle}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F5F5F1] tracking-tight mb-3">
          Who&apos;s Exploring Today?
        </h1>
        <p className="text-sm sm:text-base text-[#A3A3AD] mb-10 sm:mb-12">
          Choose a profile to jump directly into that part of my portfolio.
        </p>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {profiles.map((profile, idx) => (
            <motion.button
              key={profile.id}
              type="button"
              onClick={() => onSelectProfile(profile)}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={shouldReduceMotion ? {} : { y: -6, scale: 1.03 }}
              className="group bg-[#141418] hover:bg-[#1C1C22] border border-white/10 hover:border-[#E50914]/70 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 shadow-lg hover:shadow-[0_12px_35px_rgba(229,9,20,0.2)] cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#E50914]"
            >
              {/* Avatar Box */}
              <div
                className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br ${profile.accent} flex items-center justify-center mb-5 shadow-inner group-hover:ring-4 group-hover:ring-white/20 transition-all`}
              >
                {getProfileIcon(profile.id)}
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/10 text-[#E50914] mb-2">
                {profile.badge}
              </span>

              <h2 className="text-xl font-bold text-[#F5F5F1] group-hover:text-white mb-1">
                {profile.name}
              </h2>
              <p className="text-xs font-semibold text-[#A3A3AD] mb-2">{profile.role}</p>
              <p className="text-xs text-[#A3A3AD]/80 leading-relaxed mb-4">
                {profile.tagline}
              </p>

              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F5F1] group-hover:text-[#E50914] transition-colors">
                <span>Enter</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
