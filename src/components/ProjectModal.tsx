import React, { useEffect } from 'react';
import { Award, ExternalLink, Github, Users, X } from 'lucide-react';
import { ProjectEntry } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono text-teal-800 mb-2">{project.categoryLabel}</p>
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              {project.title}
            </h2>
            <p className="text-base text-slate-600 mt-1">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2.5 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h3 className="text-xs font-mono text-slate-500 mb-2">PROJECT OVERVIEW</h3>
            <p className="text-[15px] text-slate-700 leading-relaxed">{project.description}</p>
            {project.extendedContext && (
              <p className="text-[15px] text-slate-700 leading-relaxed mt-3">
                {project.extendedContext}
              </p>
            )}
          </div>

          {(project.contribution || project.team) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {project.contribution && (
                <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
                  <p className="text-xs font-mono text-slate-500">MY CONTRIBUTION</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">
                    {project.contribution}
                  </p>
                </div>
              )}
              {project.team && (
                <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
                  <p className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>TEAM</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{project.team}</p>
                </div>
              )}
            </div>
          )}

          {project.achievement && (
            <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 flex items-start gap-3">
              <Award className="w-5 h-5 text-teal-800 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-mono text-teal-800">RECOGNITION</p>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">{project.achievement}</p>
              </div>
            </div>
          )}

          {project.technologies && project.technologies.length > 0 && (
            <div>
              <h3 className="text-xs font-mono text-slate-500 mb-2">VERIFIED TECHNOLOGIES</h3>
              <p className="text-sm text-slate-700">{project.technologies.join(' · ')}</p>
            </div>
          )}

          <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>View Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-teal-800 border border-teal-200 rounded-lg hover:bg-teal-50 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors ml-auto"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
