import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_SECTION_COPY, PERSONAL_INFO } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-20 border-t border-slate-200 bg-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-mono text-teal-400 font-medium">08. CONTACT</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {CONTACT_SECTION_COPY.heading}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              {CONTACT_SECTION_COPY.supportingText}
            </p>
            <p className="text-xs font-mono text-slate-400 pt-2">
              {CONTACT_SECTION_COPY.referencesNote}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 divide-y divide-slate-800">
              {/* Email */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400">EMAIL</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm sm:text-base font-medium text-white hover:text-teal-300 transition-colors truncate block mt-0.5"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-teal-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400">PHONE</p>
                    <a
                      href={PERSONAL_INFO.phoneHref}
                      className="text-sm sm:text-base font-medium text-white hover:text-teal-300 transition-colors tabular-nums block mt-0.5"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-4 h-4 text-teal-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Github className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400">GITHUB</p>
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm sm:text-base font-medium text-white hover:text-teal-300 transition-colors truncate block mt-0.5"
                    >
                      {PERSONAL_INFO.githubDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Conditional LinkedIn (only visible when URL is provided) */}
              {PERSONAL_INFO.linkedinUrl && (
                <div className="p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Linkedin className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-400">LINKEDIN</p>
                      <a
                        href={PERSONAL_INFO.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm sm:text-base font-medium text-white hover:text-teal-300 transition-colors truncate block mt-0.5"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="p-5 flex items-center gap-3.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-slate-400">LOCATION</p>
                  <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
