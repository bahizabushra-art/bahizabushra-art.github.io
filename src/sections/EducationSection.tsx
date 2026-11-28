import React from 'react';
import { EDUCATION_DATA } from '../data/portfolio';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 lg:py-24 border-t border-stone-200 bg-[#FAF9F6]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-800 mb-3">
            Education
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            Academic Background
          </h2>
        </div>

        <ol className="space-y-4">
          {EDUCATION_DATA.map((edu) => (
            <li
              key={edu.institution}
              className="rounded-xl border border-stone-200 bg-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-base sm:text-lg font-bold text-stone-900">{edu.institution}</h3>
                <p className="text-sm sm:text-[15px] font-medium text-stone-700 mt-1">
                  {edu.degree}
                </p>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">{edu.status}</p>
              </div>

              <div className="sm:text-right shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                <p className="text-sm font-semibold text-emerald-800 tabular-nums">{edu.grade}</p>
                <p className="text-xs font-mono text-stone-500 mt-1 tabular-nums">{edu.period}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
