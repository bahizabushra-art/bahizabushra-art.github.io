import React, { useState } from 'react';
import { ArrowUpRight, Award, ExternalLink, Github, Users } from 'lucide-react';
import {
  PROJECTS_DATA,
  ProjectCategoryFilter,
  ProjectEntry,
} from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectEntry) => void;
}

const FILTER_OPTIONS: ProjectCategoryFilter[] = ['All', 'FinTech', 'AI', 'Web Development'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<ProjectCategoryFilter>('All');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.filterGroup === filter);

  return (
    <section id="projects" className="py-20 lg:py-24 border-t border-stone-200 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-emerald-800 mb-3">
              Featured Projects
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
              Selected Software &amp; AI Projects
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-2.5 max-w-2xl">
              Practical systems built across financial reconciliation, web application development,
              and applied artificial intelligence.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-[#F3F2EE] rounded-lg border border-stone-200 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-800 ${
                    isActive
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {visibleProjects.map((project) => {
            const isLeadFinTech = project.featured && filter === 'All';

            return (
              <article
                key={project.id}
                className={`rounded-xl border transition-colors p-6 sm:p-8 flex flex-col justify-between ${
                  isLeadFinTech
                    ? 'border-emerald-800/35 bg-[#F4F6F4] text-stone-900'
                    : project.achievement
                      ? 'border-stone-300 bg-[#FAF9F6] hover:bg-white hover:border-emerald-800/35 text-stone-900'
                      : 'border-stone-200 bg-[#FAF9F6] hover:bg-white hover:border-stone-300 text-stone-900'
                }`}
              >
                <div
                  className={
                    isLeadFinTech ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start' : ''
                  }
                >
                  <div className={isLeadFinTech ? 'lg:col-span-7' : ''}>
                    <p className="text-xs font-mono text-emerald-800 font-medium mb-2">
                      {project.categoryLabel}
                    </p>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                      {project.title} —{' '}
                      <span className="text-stone-600 font-medium">{project.subtitle}</span>
                    </h3>

                    <p className="mt-4 text-[15px] leading-relaxed text-stone-700">
                      {project.description}
                    </p>

                    {project.extendedContext && (
                      <p className="mt-3 text-[15px] leading-relaxed text-stone-700">
                        {project.extendedContext}
                      </p>
                    )}
                  </div>

                  {isLeadFinTech && (
                    <div className="lg:col-span-5 space-y-4 rounded-xl border border-stone-200 bg-white p-5">
                      <div>
                        <p className="text-[11px] font-mono text-stone-500">
                          RECONCILIATION SCOPE
                        </p>
                        <p className="text-sm text-stone-700 mt-1.5 leading-relaxed">
                          Payment Transactions · Courier Settlements · Bank Deposits · Returns →
                          Unified TraceID Audit Trail
                        </p>
                      </div>

                      {project.contribution && (
                        <div className="pt-3 border-t border-stone-200">
                          <p className="text-[11px] font-mono text-stone-500">MY CONTRIBUTION</p>
                          <p className="text-sm font-semibold text-stone-900 mt-1">
                            {project.contribution}
                          </p>
                        </div>
                      )}

                      {project.achievement && (
                        <div className="pt-3 border-t border-stone-200">
                          <p className="text-[11px] font-mono text-emerald-800 font-semibold">
                            RECOGNITION
                          </p>
                          <p className="text-sm font-semibold text-stone-900 mt-1">
                            {project.achievement}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${
                    isLeadFinTech ? 'border-stone-300/70' : 'border-stone-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-stone-600">
                    {!isLeadFinTech && project.contribution && (
                      <span>
                        <strong className="text-stone-900">Contribution:</strong>{' '}
                        {project.contribution}
                      </span>
                    )}
                    {project.team && (
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Team: {project.team}</span>
                      </span>
                    )}
                    {!isLeadFinTech && project.achievement && (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-900">
                        <Award className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>{project.achievement}</span>
                      </span>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <span>Stack: {project.technologies.join(' · ')}</span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 ml-auto">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:text-emerald-950 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
