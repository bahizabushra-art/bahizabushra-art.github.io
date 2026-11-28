import React from 'react';
import {
  COMPETENCIES_DATA,
  LANGUAGES_DATA,
  SKILLS_DATA,
} from '../data/portfolio';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 lg:py-24 border-t border-stone-200 bg-[#FAF9F6]">
      <div className="max-w-5xl mx-auto px-6 space-y-12">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-800 mb-3">
            Technical Skills
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            Technical Stack, Competencies &amp; Languages
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2.5 max-w-2xl">
            Organized overview of programming languages, web technologies, databases, and
            collaborative engineering tools used across coursework and project builds.
          </p>
        </div>

        {/* Categorized Technical Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS_DATA.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-stone-200 bg-white p-6"
            >
              <h3 className="text-sm font-bold text-stone-900 pb-3 border-b border-stone-200">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-stone-700">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2.5">
                    <span className="text-emerald-700 font-mono text-xs">—</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-7">
          <h3 className="text-sm font-bold text-stone-900 pb-3 border-b border-stone-200">
            Core Competencies
          </h3>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2.5 text-sm text-stone-700">
            {COMPETENCIES_DATA.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-emerald-700 font-mono text-xs">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Languages */}
        <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-7">
          <h3 className="text-sm font-bold text-stone-900 pb-3 border-b border-stone-200">
            Languages
          </h3>
          <ul className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-2.5 text-sm text-stone-800 font-medium">
            {LANGUAGES_DATA.map((lang) => (
              <li key={lang} className="flex items-center gap-2">
                <span className="text-emerald-700 font-mono text-xs">—</span>
                <span>{lang}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
