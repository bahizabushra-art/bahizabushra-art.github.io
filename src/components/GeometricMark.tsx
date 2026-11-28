import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolio';

export const GeometricMark: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative h-full min-h-[360px] rounded-2xl border border-stone-200 bg-[#F3F4F0] text-stone-900 p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
      {/* Subtle light architectural line grid */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 360"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="arch-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#D6D3D1" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="420" height="360" fill="url(#arch-grid)" />
        <line x1="0" y1="265" x2="420" y2="95" stroke="#065F46" strokeOpacity="0.25" strokeWidth="1.25" />
        <circle cx="335" cy="130" r="52" fill="none" stroke="#065F46" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="335" cy="130" r="22" fill="none" stroke="#A8A29E" strokeOpacity="0.4" strokeWidth="1" />
      </svg>

      {/* Top Header with Compact Professional Portrait */}
      <div className="relative z-10 flex items-center gap-4">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-emerald-800/25 bg-white shadow-xs shrink-0">
          {!imgFailed ? (
            <img
              src={PERSONAL_INFO.portraitPath}
              alt={`${PERSONAL_INFO.fullName}, ${PERSONAL_INFO.professionalTitle}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-emerald-50">
              <span className="font-serif text-2xl font-semibold tracking-tight text-emerald-800">
                BN
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-mono text-emerald-800 font-semibold tracking-wide">
            PORTFOLIO &amp; CV
          </p>
          <p className="text-base sm:text-lg font-bold text-stone-900 leading-snug mt-0.5">
            {PERSONAL_INFO.fullName}
          </p>
          <p className="text-xs text-stone-700 mt-1">
            B.Sc. IT &amp; Management · DIU
          </p>
          <p className="text-xs font-mono text-stone-500 mt-0.5">
            {PERSONAL_INFO.location}
          </p>
        </div>
      </div>

      {/* Central Editorial Statement */}
      <div className="relative z-10 my-7">
        <p className="font-serif text-2xl sm:text-[1.7rem] leading-snug text-stone-900 tracking-tight">
          Structured software, transparent systems, and practical AI.
        </p>
      </div>

      {/* Clean Unboxed Focus Ledger */}
      <div className="relative z-10 pt-5 border-t border-stone-300/80 grid grid-cols-2 gap-4 text-xs">
        <div>
          <p className="font-mono text-stone-500">CORE DOMAIN</p>
          <p className="text-stone-900 font-semibold mt-1">FinTech &amp; Reconciliation</p>
        </div>
        <div>
          <p className="font-mono text-stone-500">APPLIED ENGINEERING</p>
          <p className="text-stone-900 font-semibold mt-1">Full-Stack &amp; AI Systems</p>
        </div>
      </div>
    </div>
  );
};
