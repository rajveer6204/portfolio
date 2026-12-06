import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Palette, Terminal, Compass } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const ProfileSelector = ({ onSelectProfile }) => {
  const shouldReduceMotion = useReducedMotion();
  const { profiles, seriesMeta, personalInfo } = siteConfig;

  const getIcon = (id) => {
    switch (id) {
      case 'developer':
        return <Code2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
      case 'designer':
        return <Palette className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
      case 'programmer':
        return <Terminal className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
      default:
        return <Compass className="w-10 h-10 sm:w-12 sm:h-12 text-white" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      className="min-h-screen cinema-bg flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl w-full text-center">
        <p className="font-display text-2xl sm:text-3xl text-[#F5F5F1] tracking-widest mb-1">
          {seriesMeta.brandName}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#E50914] mb-8">
          {seriesMeta.brandTag}
        </p>

        <h1 className="text-2xl sm:text-4xl font-bold text-[#F5F5F1] tracking-tight mb-10">
          Who&apos;s watching?
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-7 max-w-3xl mx-auto mb-10">
          {profiles.map((profile, idx) => (
            <motion.button
              key={profile.id}
              type="button"
              onClick={() => onSelectProfile(profile)}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              whileHover={shouldReduceMotion ? {} : { y: -6, scale: 1.04 }}
              className="group flex flex-col items-center text-center cursor-pointer focus:outline-hidden"
            >
              <div
                className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-gradient-to-br ${profile.gradient} flex items-center justify-center mb-3.5 shadow-xl border-2 border-transparent group-hover:border-white group-focus-visible:border-white transition-all overflow-hidden`}
              >
                {profile.badge === 'MAIN' && (
                  <span className="absolute top-1.5 right-1.5 z-20 px-2 py-0.5 rounded-sm bg-[#E50914] text-white text-[9px] font-extrabold tracking-widest uppercase shadow-md">
                    MAIN
                  </span>
                )}
                {profile.id === 'developer' && personalInfo.profileImage ? (
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  getIcon(profile.id)
                )}
              </div>

              <span className="text-sm sm:text-base font-bold text-[#F5F5F1] group-hover:text-white">
                {profile.name}
              </span>
              <span className="text-[11px] text-[#A1A1AA] mt-0.5 leading-snug max-w-[140px]">
                {profile.subtitle}
              </span>
            </motion.button>
          ))}
        </div>

        <p className="text-xs text-[#A1A1AA]/80 max-w-md mx-auto">
          {seriesMeta.tagline}
        </p>
      </div>
    </motion.div>
  );
};
