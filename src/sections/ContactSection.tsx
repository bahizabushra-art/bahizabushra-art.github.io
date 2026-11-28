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
    <section
      id="contact"
      className="py-20 lg:py-24 border-t border-stone-200 bg-[#F3F2EE] text-stone-900"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium tracking-widest uppercase text-emerald-800">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              {CONTACT_SECTION_COPY.heading}
            </h2>
            <p className="text-base text-stone-600 leading-relaxed max-w-xl">
              {CONTACT_SECTION_COPY.supportingText}
            </p>
            <p className="text-xs font-mono text-stone-500 pt-2">
              {CONTACT_SECTION_COPY.referencesNote}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-stone-200 bg-white divide-y divide-stone-200">
              {/* Email */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-stone-500">EMAIL</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm sm:text-base font-semibold text-stone-900 hover:text-emerald-800 transition-colors truncate block mt-0.5"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-800" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Phone className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-stone-500">PHONE</p>
                    <a
                      href={PERSONAL_INFO.phoneHref}
                      className="text-sm sm:text-base font-semibold text-stone-900 hover:text-emerald-800 transition-colors tabular-nums block mt-0.5"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-800" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Github className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-stone-500">GITHUB</p>
                    <a
                      href={PERSONAL_INFO.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm sm:text-base font-semibold text-stone-900 hover:text-emerald-800 transition-colors truncate block mt-0.5"
                    >
                      {PERSONAL_INFO.githubDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Conditional LinkedIn */}
              {PERSONAL_INFO.linkedinUrl && (
                <div className="p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Linkedin className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-stone-500">LINKEDIN</p>
                      <a
                        href={PERSONAL_INFO.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm sm:text-base font-semibold text-stone-900 hover:text-emerald-800 transition-colors truncate block mt-0.5"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="p-5 flex items-center gap-3.5">
                <MapPin className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-stone-500">LOCATION</p>
                  <p className="text-sm sm:text-base font-semibold text-stone-900 mt-0.5">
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
