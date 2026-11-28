import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { GeometricMark } from '../components/GeometricMark';

interface HeroSectionProps {
  onOpenCV: () => void;
}

const HERO_RECOGNITIONS = [
  {
    distinction: 'Champion',
    title: 'Infinity AI BuildFest 2026',
    detail: '3,500+ participants · 208 finalist teams · CyLink Learn',
  },
  {
    distinction: 'Finalist',
    title: 'Bangladesh ICT & Innovation Awards 2026',
    detail: 'Top 130+ of 450+ apps · TraceID Link',
  },
  {
    distinction: '2× Project Winner',
    title: 'Build With AI Hack Days & ITM Web Demo',
    detail: 'CalenAI · DIU Transport',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCV }) => {
  return (
    <section id="home" className="pt-14 pb-16 lg:pt-20 lg:pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Identity & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-mono text-emerald-800 font-semibold tracking-wide uppercase mb-3">
                {PERSONAL_INFO.fullName}
              </p>

              <p className="text-base sm:text-lg font-semibold text-stone-700 mb-3">
                {PERSONAL_INFO.professionalTitle}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] font-bold tracking-tight text-stone-900 leading-[1.1] max-w-2xl">
                {PERSONAL_INFO.heroTagline}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-stone-600 leading-[1.7] max-w-2xl">
                {PERSONAL_INFO.heroIntro}
              </p>
            </div>

            <div className="mt-8 pt-7 border-t border-stone-200 space-y-5">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCV}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download My CV</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-stone-700 bg-white border border-stone-200 rounded-lg hover:border-stone-300 hover:text-stone-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-stone-600">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-stone-900 transition-colors"
                >
                  <Github className="w-4 h-4 text-stone-700" aria-hidden="true" />
                  <span>GitHub ({PERSONAL_INFO.githubDisplay})</span>
                </a>

                {PERSONAL_INFO.linkedinUrl && (
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-stone-900 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-stone-700" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Compact Portrait & Light Stone Identity */}
          <div className="lg:col-span-5">
            <GeometricMark />
          </div>
        </div>

        {/* Subtle Recognition Highlights Strip */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 rounded-xl border border-stone-200 bg-white overflow-hidden">
          {HERO_RECOGNITIONS.map((item, idx) => (
            <div
              key={item.title}
              className={`p-5 ${idx > 0 ? 'border-t md:border-t-0 md:border-l border-stone-200' : ''}`}
            >
              <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-emerald-800">
                {item.distinction}
              </p>
              <p className="text-sm font-bold text-stone-900 mt-1">{item.title}</p>
              <p className="text-xs text-stone-600 mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
