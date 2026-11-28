import React from 'react';
import { LEADERSHIP_DATA, WORKSHOPS_DATA } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 lg:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Leadership & Extracurricular Experience */}
          <div className="lg:col-span-8">
            <p className="text-xs font-mono text-teal-800 font-medium mb-2">
              06. LEADERSHIP &amp; EXTRACURRICULAR EXPERIENCE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">
              Student Leadership, Organizing &amp; Volunteering
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-8 max-w-2xl">
              Collaborative leadership, design team contributions, and community volunteering across
              university organizations and student programs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {LEADERSHIP_DATA.map((item, idx) => (
                <article
                  key={`${item.role}-${item.organization}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 mb-2">
                      <span>{item.organization}</span>
                      {item.teamOrProgram && (
                        <span className="text-teal-800 font-medium">{item.teamOrProgram}</span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{item.role}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>

                  {item.outcome && (
                    <p className="text-xs font-semibold text-slate-900 mt-4 pt-3 border-t border-slate-200">
                      {item.outcome}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Workshops & Technical Activities */}
          <div className="lg:col-span-4">
            <p className="text-xs font-mono text-teal-800 font-medium mb-2">
              07. TECHNICAL ACTIVITIES
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">
              Workshops &amp; Events
            </h2>
            <p className="text-sm text-slate-600 mb-8">
              Hands-on technical event and workshop participation.
            </p>

            <ul className="rounded-xl border border-slate-200 bg-[#FAF9F6] divide-y divide-slate-200">
              {WORKSHOPS_DATA.map((workshop, index) => (
                <li key={workshop.title} className="p-5 flex items-start gap-4">
                  <span className="text-xs font-mono text-slate-400 tabular-nums mt-0.5">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{workshop.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{workshop.context}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
