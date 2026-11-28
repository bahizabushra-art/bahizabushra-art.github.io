import React from 'react';
import { PERSONAL_INFO } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-stone-200 bg-[#F3F2EE] text-stone-600 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <p>
          <span className="text-stone-900 font-semibold">{PERSONAL_INFO.fullName}</span>{' '}
          <span aria-hidden="true">·</span> {PERSONAL_INFO.professionalTitle}
        </p>

        <div className="flex items-center gap-6">
          <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-stone-900 transition-colors">
            Email
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-stone-900 transition-colors"
          >
            GitHub
          </a>
          {PERSONAL_INFO.linkedinUrl && (
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-900 transition-colors"
            >
              LinkedIn
            </a>
          )}
          <a href="#home" className="hover:text-stone-900 transition-colors">
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
};
