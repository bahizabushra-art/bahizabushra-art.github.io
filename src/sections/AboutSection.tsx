import React from 'react';
import { EDUCATION_DATA, PERSONAL_INFO } from '../data/portfolio';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 lg:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* About Me */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-mono text-teal-800 font-medium mb-2">01. ABOUT ME</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Building Practical Software with a FinTech Direction
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base text-slate-600 leading-[1.75]">
              <p className="text-slate-800 font-medium">{PERSONAL_INFO.professionalSummary}</p>
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div id="education" className="lg:col-span-5">
            <p className="text-xs font-mono text-teal-800 font-medium mb-2">02. EDUCATION</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">
              Academic Background
            </h2>

            <ol className="space-y-4">
              {EDUCATION_DATA.map((edu) => (
                <li
                  key={edu.institution}
                  className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 mb-2">
                    <span className="tabular-nums">{edu.period}</span>
                    <span className="font-semibold text-teal-800 tabular-nums">{edu.grade}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{edu.institution}</h3>
                  <p className="text-sm font-medium text-slate-700 mt-1">{edu.degree}</p>
                  <p className="text-xs text-slate-500 mt-1.5">{edu.status}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
