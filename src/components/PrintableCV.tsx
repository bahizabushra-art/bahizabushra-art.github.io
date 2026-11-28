import React from 'react';
import {
  ACHIEVEMENTS_DATA,
  COMPETENCIES_DATA,
  CONTACT_SECTION_COPY,
  EDUCATION_DATA,
  LANGUAGES_DATA,
  LEADERSHIP_DATA,
  PERSONAL_INFO,
  PROJECTS_DATA,
  SKILLS_DATA,
  WORKSHOPS_DATA,
} from '../data/portfolio';

export const CVDocumentContent: React.FC = () => {
  const contactParts = [
    PERSONAL_INFO.location,
    PERSONAL_INFO.phone,
    PERSONAL_INFO.email,
    PERSONAL_INFO.githubUrl,
    PERSONAL_INFO.linkedinUrl ? PERSONAL_INFO.linkedinUrl : null,
  ].filter(Boolean);

  return (
    <article className="max-w-[760px] mx-auto font-sans text-stone-900 bg-white">
      <header className="pb-3 border-b border-stone-900">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 uppercase">
          {PERSONAL_INFO.fullName}
        </h1>
        <p className="text-sm font-medium text-stone-800 mt-0.5">
          {PERSONAL_INFO.professionalTitle}
        </p>
        <p className="text-xs text-stone-700 mt-1.5 leading-relaxed">
          {contactParts.join(' | ')}
        </p>
      </header>

      <section className="cv-section mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-stone-900 border-b border-stone-300 pb-1 mb-2">
          Professional Summary
        </h2>
        <p className="text-[10.5pt] text-stone-800 leading-relaxed">
          {PERSONAL_INFO.professionalSummary}
        </p>
      </section>

      <section className="cv-section mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-stone-900 border-b border-stone-300 pb-1 mb-2">
          Education
        </h2>
        <div className="space-y-2.5">
          {EDUCATION_DATA.map((edu) => (
            <div key={edu.institution} className="cv-item">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[10.5pt] font-bold text-stone-900">{edu.institution}</h3>
                <span className="text-xs text-stone-700 tabular-nums shrink-0">{edu.period}</span>
              </div>
              <p className="text-[10pt] text-stone-800">
                {edu.degree} — {edu.status} | {edu.grade}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-stone-900 border-b border-stone-300 pb-1 mb-2">
          Technical Skills
        </h2>
        <div className="space-y-1 text-[10pt] text-stone-800">
          {SKILLS_DATA.map((group) => (
            <p key={group.category} className="cv-item">
              <span className="font-semibold text-stone-900">{group.category}: </span>
              <span>{group.skills.join(', ')}</span>
            </p>
          ))}
        </div>
      </section>

      <section className="cv-section mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-stone-900 border-b border-stone-300 pb-1 mb-2">
          Projects
        </h2>
        <div className="space-y-3">
          {PROJECTS_DATA.map((project) => (
            <div key={project.id} className="cv-item">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[10.5pt] font-bold text-stone-900">
                  {project.title} — {project.subtitle}
                </h3>
                <span className="text-xs text-stone-700 shrink-0">{project.filterGroup}</span>
              </div>
              <p className="text-[10pt] text-stone-800 mt-0.5 leading-snug">
                {project.description}
                {project.extendedContext ? ` ${project.extendedContext}` : ''}
              </p>
              <p className="text-[9.5pt] text-stone-700 mt-0.5">
                {[
                  project.contribution ? `Contribution: ${project.contribution}` : null,
                  project.team ? `Team: ${project.team}` : null,
                  project.achievement ? `Recognition: ${project.achievement}` : null,
                  project.technologies && project.technologies.length > 0
                    ? `Technologies: ${project.technologies.join(', ')}`
                    : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-stone-900 border-b border-stone-300 pb-1 mb-2">
          Achievements &amp; Recognition
        </h2>
        <ul className="list-disc pl-5 space-y-1 text-[10pt] text-stone-800">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
            <li key={idx} className="cv-item">
              <span className="font-semibold text-stone-900">{item.distinction}</span> —{' '}
              {item.event}
              {item.project ? ` (Project: ${item.project}` : ''}
              {item.project && item.team ? `, Team: ${item.team})` : item.project ? ')' : ''}
              {item.details ? `. ${item.details}` : ''}
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-stone-900 border-b border-stone-300 pb-1 mb-2">
          Leadership &amp; Extracurricular Experience
        </h2>
        <ul className="list-disc pl-5 space-y-1 text-[10pt] text-stone-800">
          {LEADERSHIP_DATA.map((item, idx) => (
            <li key={idx} className="cv-item">
              <span className="font-semibold text-stone-900">
                {item.role} — {item.organization}
              </span>
              {item.teamOrProgram ? ` (${item.teamOrProgram})` : ''}: {item.description}
              {item.outcome ? ` ${item.outcome}.` : ''}
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-stone-900 border-b border-stone-300 pb-1 mb-2">
          Activities, Competencies &amp; Languages
        </h2>
        <div className="space-y-1 text-[10pt] text-stone-800">
          <p className="cv-item">
            <span className="font-semibold text-stone-900">Workshops &amp; Technical Activities: </span>
            {WORKSHOPS_DATA.map((w) => w.title).join(', ')}
          </p>
          <p className="cv-item">
            <span className="font-semibold text-stone-900">Core Competencies: </span>
            {COMPETENCIES_DATA.join(', ')}
          </p>
          <p className="cv-item">
            <span className="font-semibold text-stone-900">Languages: </span>
            {LANGUAGES_DATA.join(', ')}
          </p>
          <p className="cv-item pt-1 text-[9.5pt] text-stone-600">
            {CONTACT_SECTION_COPY.referencesNote}
          </p>
        </div>
      </section>
    </article>
  );
};

export const PrintableCV: React.FC = () => {
  return (
    <div className="print-cv-root" aria-hidden="true">
      <CVDocumentContent />
    </div>
  );
};
