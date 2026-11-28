import React from 'react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolio';

export const AchievementsSection: React.FC = () => {
  const featuredAwards = ACHIEVEMENTS_DATA.slice(0, 2);
  const winningAwards = ACHIEVEMENTS_DATA.slice(2, 4);
  const additionalRecognitions = ACHIEVEMENTS_DATA.slice(4);

  return (
    <section id="achievements" className="py-20 lg:py-24 border-t border-stone-200 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-widest uppercase text-emerald-800 mb-3">
            Achievements &amp; Recognition
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            Awards, Hackathons &amp; Finalist Selections
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2.5">
            Verified honors from competitive AI buildfests, national innovation showcases, and
            university project demonstrations.
          </p>
        </div>

        {/* Tier 1: Flagship Honors (Champion & National ICT Finalist) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredAwards.map((item) => (
            <article
              key={item.event}
              className="rounded-xl border-2 border-emerald-800/35 bg-[#F4F7F5] text-stone-900 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-800">
                    {item.distinction}
                  </span>
                  <Award className="w-5 h-5 text-emerald-800 shrink-0" aria-hidden="true" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                  {item.event}
                </h3>

                {item.details && (
                  <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed mt-3.5">
                    {item.details}
                  </p>
                )}
              </div>

              {(item.project || item.team) && (
                <div className="mt-6 pt-4 border-t border-emerald-800/15 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs text-stone-700">
                  {item.project && (
                    <p>
                      <span className="text-stone-500">Project:</span>{' '}
                      <span className="font-semibold text-stone-900">{item.project}</span>
                    </p>
                  )}
                  {item.team && (
                    <p>
                      <span className="text-stone-500">Team:</span>{' '}
                      <span className="font-semibold text-stone-900">{item.team}</span>
                    </p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Tier 2: Hackathon & Demonstration Winners */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {winningAwards.map((item) => (
            <article
              key={item.event}
              className="rounded-xl border border-stone-300 bg-white p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-800">
                    {item.distinction}
                  </span>
                  <Award className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                  {item.event}
                </h3>

                {item.details && (
                  <p className="text-sm text-stone-600 leading-relaxed mt-3">{item.details}</p>
                )}
              </div>

              {(item.project || item.team) && (
                <div className="mt-5 pt-4 border-t border-stone-200 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone-700">
                  {item.project && (
                    <p>
                      <span className="font-semibold text-stone-900">Project:</span> {item.project}
                    </p>
                  )}
                  {item.team && (
                    <p>
                      <span className="font-semibold text-stone-900">Team:</span> {item.team}
                    </p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Tier 3: Additional Recognitions */}
        {additionalRecognitions.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {additionalRecognitions.map((item) => (
              <article
                key={item.event}
                className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-stone-700">
                      {item.distinction}
                    </span>
                    <Award className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                    {item.event}
                  </h3>

                  {item.details && (
                    <p className="text-sm text-stone-600 leading-relaxed mt-2.5">{item.details}</p>
                  )}
                </div>

                {(item.project || item.team) && (
                  <div className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone-600">
                    {item.project && (
                      <p>
                        <span className="font-semibold text-stone-900">Project:</span> {item.project}
                      </p>
                    )}
                    {item.team && (
                      <p>
                        <span className="font-semibold text-stone-900">Team:</span> {item.team}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
