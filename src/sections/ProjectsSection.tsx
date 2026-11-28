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
    <section id="projects" className="py-16 lg:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono text-teal-800 font-medium mb-2">
              04. FEATURED PROJECTS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Selected Software &amp; AI Projects
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
              Practical systems built across financial reconciliation, web application development,
              and applied artificial intelligence.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto"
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
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-800 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleProjects.map((project) => {
            const isLeadFinTech = project.featured && filter === 'All';

            return (
              <article
                key={project.id}
                className={`rounded-xl border transition-colors p-6 sm:p-7 flex flex-col justify-between ${
                  isLeadFinTech
                    ? 'lg:col-span-2 border-slate-900 bg-slate-950 text-slate-100'
                    : 'border-slate-200 bg-[#FAF9F6] hover:bg-white hover:border-slate-300 text-slate-900'
                }`}
              >
                <div
                  className={
                    isLeadFinTech ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start' : ''
                  }
                >
                  <div className={isLeadFinTech ? 'lg:col-span-7' : ''}>
                    <p
                      className={`text-xs font-mono mb-2 ${
                        isLeadFinTech ? 'text-teal-400' : 'text-teal-800'
                      }`}
                    >
                      {project.categoryLabel}
                    </p>

                    <h3
                      className={`text-xl sm:text-2xl font-bold tracking-tight ${
                        isLeadFinTech ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {project.title} —{' '}
                      <span className={isLeadFinTech ? 'text-slate-300 font-medium' : 'text-slate-600 font-medium'}>
                        {project.subtitle}
                      </span>
                    </h3>

                    <p
                      className={`mt-4 text-[15px] leading-relaxed ${
                        isLeadFinTech ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {project.description}
                    </p>

                    {project.extendedContext && (
                      <p
                        className={`mt-3 text-[15px] leading-relaxed ${
                          isLeadFinTech ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {project.extendedContext}
                      </p>
                    )}
                  </div>

                  {/* Lead Card Right Column: Contribution & Recognition Summary */}
                  {isLeadFinTech && (
                    <div className="lg:col-span-5 space-y-4 rounded-xl border border-slate-800 bg-slate-900/90 p-5">
                      <div>
                        <p className="text-[11px] font-mono text-slate-400">
                          RECONCILIATION SCOPE
                        </p>
                        <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                          Payment Transactions · Courier Settlements · Bank Deposits · Returns →
                          Unified TraceID Audit Trail
                        </p>
                      </div>

                      {project.contribution && (
                        <div className="pt-3 border-t border-slate-800">
                          <p className="text-[11px] font-mono text-slate-400">MY CONTRIBUTION</p>
                          <p className="text-sm font-semibold text-white mt-1">
                            {project.contribution}
                          </p>
                        </div>
                      )}

                      {project.achievement && (
                        <div className="pt-3 border-t border-slate-800">
                          <p className="text-[11px] font-mono text-teal-400">RECOGNITION</p>
                          <p className="text-sm font-semibold text-white mt-1">
                            {project.achievement}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Metadata & Actions Footer */}
                <div
                  className={`mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${
                    isLeadFinTech ? 'border-slate-800' : 'border-slate-200'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs ${
                      isLeadFinTech ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {!isLeadFinTech && project.contribution && (
                      <span>
                        <strong className="text-slate-900">Contribution:</strong>{' '}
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
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                        <Award className="w-3.5 h-3.5 text-teal-800 shrink-0" aria-hidden="true" />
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
                        className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                          isLeadFinTech
                            ? 'text-slate-300 hover:text-white'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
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
                        className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                          isLeadFinTech
                            ? 'text-teal-300 hover:text-teal-200'
                            : 'text-teal-800 hover:text-teal-900'
                        }`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                        isLeadFinTech
                          ? 'text-teal-300 hover:text-teal-200'
                          : 'text-teal-800 hover:text-teal-950'
                      }`}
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
