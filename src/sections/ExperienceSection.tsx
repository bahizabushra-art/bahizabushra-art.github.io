import React from 'react';
import { LEADERSHIP_DATA, WORKSHOPS_DATA } from '../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <>
      {/* Leadership & Extracurricular Experience */}
      <section id="experience" className="py-20 lg:py-24 border-t border-stone-200 bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-widest uppercase text-emerald-800 mb-3">
              Leadership &amp; Experience
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
              Student Leadership, Organizing &amp; Volunteering
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-2.5">
              Collaborative leadership, design team contributions, and community volunteering across
              university organizations and student programs.
            </p>
          </div>

          <div className="space-y-4">
            {LEADERSHIP_DATA.map((item, idx) => (
              <article
                key={`${item.role}-${item.organization}-${idx}`}
                className="rounded-xl border border-stone-200 bg-white p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-500 mb-1.5">
                    <span className="text-stone-700 font-medium">{item.organization}</span>
                    {item.teamOrProgram && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-800 font-medium">{item.teamOrProgram}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-stone-900">{item.role}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed mt-2">{item.description}</p>
                </div>

                {item.outcome && (
                  <p className="text-xs font-semibold text-emerald-800 sm:text-right shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                    {item.outcome}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops & Technical Activities */}
      <section id="workshops" className="py-20 lg:py-24 border-t border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-widest uppercase text-emerald-800 mb-3">
              Workshops &amp; Technical Activities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
              Community Hack Days &amp; Workshops
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-2.5">
              Hands-on participation in collaborative developer events and technical workshops.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKSHOPS_DATA.map((workshop) => (
              <li
                key={workshop.title}
                className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-6"
              >
                <h3 className="text-base font-bold text-stone-900">{workshop.title}</h3>
                <p className="text-sm text-stone-600 mt-1">{workshop.context}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
