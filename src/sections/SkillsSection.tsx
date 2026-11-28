import React from 'react';
import {
  COMPETENCIES_DATA,
  LANGUAGES_DATA,
  SKILLS_DATA,
} from '../data/portfolio';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 lg:py-20 border-t border-slate-200 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        <div>
          <p className="text-xs font-mono text-teal-800 font-medium mb-2">03. TECHNICAL SKILLS</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Technical Stack &amp; Core Competencies
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Organized overview of programming languages, web technologies, databases, and
            collaborative engineering tools used across coursework and project builds.
          </p>
        </div>

        {/* 4 Categorized Technical Skill Groups */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS_DATA.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-200">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2.5">
                      <span className="text-teal-700 font-mono text-xs">—</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-200">
              Core Competencies
            </h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2.5 text-sm text-slate-700">
              {COMPETENCIES_DATA.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-teal-700 font-mono text-xs">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-200">
              Languages
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-800">
              {LANGUAGES_DATA.map((lang) => (
                <li key={lang} className="flex items-center gap-2 font-medium">
                  <span className="text-teal-700 font-mono text-xs">—</span>
                  <span>{lang}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
