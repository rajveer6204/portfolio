import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { GraduationCap, Code2, Rocket, Briefcase, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const JourneySection = () => {
  const { journey } = siteConfig;

  const getMilestoneIcon = (index) => {
    switch (index) {
      case 0:
        return <Award className="w-5 h-5 text-slate-800" />;
      case 1:
        return <Code2 className="w-5 h-5 text-lime-700" />;
      case 2:
        return <GraduationCap className="w-5 h-5 text-slate-800" />;
      case 3:
        return <Rocket className="w-5 h-5 text-lime-700" />;
      default:
        return <Briefcase className="w-5 h-5 text-slate-800" />;
    }
  };

  return (
    <section id="journey" className="py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-8 sm:mb-12">
          <span className="w-1.5 h-6 bg-lime-400 rounded-full"></span>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              My Coding Journey
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
              From mechanical foundations to crafting full-stack software and Android applications.
            </p>
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="relative border-l-2 border-lime-200/80 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-8 sm:space-y-10">
          {journey.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative group"
            >
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-lime-400 shadow-xs flex items-center justify-center group-hover:bg-lime-400 transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-lime-600 group-hover:bg-slate-950 transition-colors"></div>
              </div>

              {/* Timeline Card */}
              <div className="bg-white rounded-3xl p-6 border border-lime-200/70 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-lime-900 text-xs font-bold">
                    {item.year}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{item.subtitle}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
