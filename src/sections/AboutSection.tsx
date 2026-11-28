import React from 'react';
import { PERSONAL_INFO } from '../data/portfolio';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-24 border-t border-stone-200 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-800 mb-3">
            About Me
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            Building Practical Software with a FinTech Direction
          </h2>

          <div className="mt-7 space-y-5 text-[15px] sm:text-base text-stone-600 leading-[1.8]">
            <p className="text-stone-800 font-medium">{PERSONAL_INFO.professionalSummary}</p>
            {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
