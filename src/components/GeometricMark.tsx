import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';

export const GeometricMark: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative h-full min-h-[360px] rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
      {/* Subtle architectural line grid */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 360"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="arch-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#475569" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="420" height="360" fill="url(#arch-grid)" />
        <line x1="0" y1="265" x2="420" y2="95" stroke="#0D9488" strokeWidth="1.25" />
        <circle cx="330" cy="130" r="52" fill="none" stroke="#14B8A6" strokeWidth="1" />
        <circle cx="330" cy="130" r="22" fill="none" stroke="#334155" strokeWidth="1" />
      </svg>

      {/* Top Header with Compact Professional Portrait */}
      <div className="relative z-10 flex items-center gap-4">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-teal-500/40 bg-slate-900 shrink-0">
          {!imgFailed ? (
            <img
              src={PERSONAL_INFO.portraitPath}
              alt={`${PERSONAL_INFO.fullName}, ${PERSONAL_INFO.professionalTitle}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-teal-950/60">
              <span className="font-serif text-2xl font-semibold tracking-tight text-teal-300">
                BN
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-mono text-teal-400 tracking-wide">
            PORTFOLIO &amp; CV
          </p>
          <p className="text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
            {PERSONAL_INFO.fullName}
          </p>
          <p className="text-xs text-slate-300 mt-1">
            B.Sc. IT &amp; Management · DIU
          </p>
          <p className="text-xs font-mono text-slate-400 mt-0.5">
            {PERSONAL_INFO.location}
          </p>
        </div>
      </div>

      {/* Central Editorial Statement */}
      <div className="relative z-10 my-7">
        <p className="font-serif text-2xl sm:text-[1.7rem] leading-snug text-white tracking-tight">
          Structured software, transparent systems, and practical AI.
        </p>
      </div>

      {/* Clean Unboxed Focus Ledger */}
      <div className="relative z-10 pt-5 border-t border-slate-800 grid grid-cols-2 gap-4 text-xs">
        <div>
          <p className="font-mono text-slate-400">CORE DOMAIN</p>
          <p className="text-slate-100 font-medium mt-1">FinTech &amp; Reconciliation</p>
        </div>
        <div>
          <p className="font-mono text-slate-400">APPLIED ENGINEERING</p>
          <p className="text-slate-100 font-medium mt-1">Full-Stack &amp; AI Systems</p>
        </div>
      </div>
    </div>
  );
};
