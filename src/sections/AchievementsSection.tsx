import React from 'react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolio';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-16 lg:py-20 border-t border-slate-200 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-xs font-mono text-teal-800 font-medium mb-2">
            05. ACHIEVEMENTS &amp; RECOGNITION
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Awards, Hackathons &amp; Shortlists
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Verified recognition across AI buildfests, university project demonstrations, social
            impact initiatives, and national innovation showcases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
            <article
              key={`${item.event}-${idx}`}
              className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-mono font-semibold text-teal-800">
                    {item.distinction}
                  </span>
                  <Award className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {item.event}
                </h3>

                {item.details && (
                  <p className="text-sm text-slate-600 leading-relaxed mt-2.5">{item.details}</p>
                )}
              </div>

              {(item.project || item.team) && (
                <div className="mt-5 pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                  {item.project && (
                    <p>
                      <span className="font-semibold text-slate-900">Project:</span> {item.project}
                    </p>
                  )}
                  {item.team && (
                    <p>
                      <span className="font-semibold text-slate-900">Team:</span> {item.team}
                    </p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
