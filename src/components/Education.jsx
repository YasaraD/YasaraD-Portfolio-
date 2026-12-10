import React from 'react';
import { motion } from 'framer-motion';
import { educationData, certificationsData, extracurricularData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import {
  GraduationCap,
  Award,
  Users,
  CheckCircle2,
  Landmark,
  Star
} from 'lucide-react';

export default function Education() {
  const [primaryEdu, ...secondaryEdus] = educationData;

  return (
    <section id="education" className="py-28 border-t border-zinc-800/80 bg-[#09090b] relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-mono font-medium mb-2 flex items-center gap-2">
            <span>05 / Academic Pedigree</span>
            <span className="w-8 h-px bg-sky-400/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education &amp; Credentials
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg mt-2 max-w-2xl">
            Computer Science degree from the University of Westminster, ongoing CIMA business accounting qualification, certifications, and extracurricular leadership.
          </p>
        </div>

        {/* Centerpiece Degree Card (IIT / University of Westminster) */}
        {primaryEdu && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-6"
          >
            <SpotlightCard className="p-6 sm:p-8 rounded-3xl bg-[#131317] border border-sky-500/35 shadow-2xl shadow-sky-500/5">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold">
                      {primaryEdu.badge}
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-zinc-400">
                      {primaryEdu.period}
                    </span>
                  </div>

                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sky-400 shrink-0 mt-0.5">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {primaryEdu.institution}
                      </h3>
                      {primaryEdu.affiliation && (
                        <p className="text-xs sm:text-sm text-sky-400/90 font-mono mt-1">
                          {primaryEdu.affiliation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <span className="text-base font-semibold text-zinc-200">{primaryEdu.degree}</span>
                    {primaryEdu.honours && (
                      <span className="text-xs sm:text-sm font-bold text-sky-400 font-mono flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/20">
                        <Star className="w-3.5 h-3.5 fill-sky-400/20" />
                        <span>{primaryEdu.honours}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mt-3">
                    {primaryEdu.description}
                  </p>
                </div>

                {primaryEdu.modules && (
                  <div className="lg:col-span-5 p-5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3">
                      {primaryEdu.modulesLabel || 'Specialized Modules'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {primaryEdu.modules.map((mod) => (
                        <span
                          key={mod}
                          className="px-3 py-1 rounded-md text-xs font-mono text-zinc-300 bg-zinc-900 border border-zinc-800"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Secondary Academic & Professional Finance Cards (CIMA + Richmond College) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {secondaryEdus.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full p-6 sm:p-8 rounded-3xl bg-[#121215] border border-zinc-800/90 hover:border-zinc-700 transition-all flex flex-col justify-between">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold">
                      {edu.badge}
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-zinc-400">{edu.period}</span>
                  </div>

                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sky-400 shrink-0 mt-0.5">
                      {idx === 0 ? <Award className="w-5 h-5" /> : <Landmark className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white tracking-tight leading-snug">
                        {edu.institution}
                      </h3>
                      <div className="text-sm sm:text-base font-semibold text-zinc-300 mt-1">{edu.degree}</div>
                    </div>
                  </div>

                  {edu.honours && (
                    <div className="text-xs sm:text-sm font-bold text-sky-400 font-mono mt-2 flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-sky-400/20" />
                      <span>{edu.honours}</span>
                    </div>
                  )}

                  <p className="text-sm text-zinc-400 leading-relaxed mt-3">{edu.description}</p>

                  {edu.modules && (
                    <div className="mt-5 pt-4 border-t border-zinc-800/80">
                      <div className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                        {edu.modulesLabel || 'Studying Modules'}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.modules.map((mod) => (
                          <span
                            key={mod}
                            className="px-3 py-1 rounded-md text-xs font-mono leading-relaxed text-zinc-300 bg-zinc-900 border border-zinc-800"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.highlights && (
                    <div className="mt-5 pt-4 border-t border-zinc-800/80 space-y-2">
                      {edu.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-sm text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Unified Certifications, Leadership & References Architectural Panel */}
        <div className="rounded-3xl border border-zinc-800/90 bg-[#121215]/75 divide-y divide-zinc-800/80 overflow-hidden">
          {/* Certifications + Extracurricular Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-800/80">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sky-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Professional Certifications</h3>
                  <div className="text-xs text-zinc-500 font-mono">Recognized Credentialing</div>
                </div>
              </div>

              {certificationsData.map((cert, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="text-base font-bold text-white">{cert.title}</h4>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-semibold shrink-0">
                      {cert.status}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-400 font-mono mb-2">
                    Issuer: <span className="text-zinc-200">{cert.issuer}</span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{cert.focus}</p>
                </div>
              ))}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sky-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Extracurricular Leadership</h3>
                  <div className="text-xs text-zinc-500 font-mono">Societies, Athletics &amp; Service</div>
                </div>
              </div>

              <div className="space-y-3.5">
                {extracurricularData.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white font-semibold">{item.organization}</strong>
                      <span className="text-zinc-500"> — {item.role}</span>
                      <p className="text-zinc-400 text-xs mt-0.5">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
