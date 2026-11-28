import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { GeometricMark } from '../components/GeometricMark';

interface HeroSectionProps {
  onOpenCV: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCV }) => {
  return (
    <section id="home" className="pt-12 pb-16 lg:pt-18 lg:pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Identity & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-mono text-teal-800 font-medium tracking-wide uppercase mb-3">
                {PERSONAL_INFO.fullName}
              </p>

              <p className="text-base sm:text-lg font-semibold text-slate-700 mb-3">
                {PERSONAL_INFO.professionalTitle}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-900 leading-[1.1] max-w-2xl">
                {PERSONAL_INFO.heroTagline}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-[1.7] max-w-2xl">
                {PERSONAL_INFO.heroIntro}
              </p>
            </div>

            <div className="mt-8 pt-7 border-t border-slate-200 space-y-5">
              {/* Three Required CTAs */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCV}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-teal-900 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download My CV</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>

              {/* Social Links (LinkedIn hidden until supplied) */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-slate-900 transition-colors"
                >
                  <Github className="w-4 h-4 text-slate-700" aria-hidden="true" />
                  <span>GitHub ({PERSONAL_INFO.githubDisplay})</span>
                </a>

                {PERSONAL_INFO.linkedinUrl && (
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-slate-900 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-slate-700" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Geometric & Typographic Identity */}
          <div className="lg:col-span-5">
            <GeometricMark />
          </div>
        </div>
      </div>
    </section>
  );
};
