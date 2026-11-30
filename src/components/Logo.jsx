import React from 'react';

export const Logo = ({ className = "h-8 w-auto" }) => {
  return (
    <div className="flex items-center gap-2 select-none group cursor-pointer">
      {/* Stylized 'R' mark matching reference */}
      <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-white shadow-xs">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 transform group-hover:scale-105 transition-transform duration-300"
        >
          {/* Black stem */}
          <rect x="7" y="6" width="5" height="24" rx="2.5" fill="#0f172a" />
          {/* Lime Green dynamic curved loop */}
          <path
            d="M10 6H20.5C24.6421 6 28 9.35786 28 13.5C28 17.6421 24.6421 21 20.5 21H11"
            stroke="url(#limeGradient)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Diagonal kick */}
          <path
            d="M17 19L26 30"
            stroke="url(#limeGradient)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="limeGradient" x1="10" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#a3e635" />
              <stop offset="1" stopColor="#65a30d" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-lime-700 transition-colors">
        Rajveer
      </span>
    </div>
  );
};
