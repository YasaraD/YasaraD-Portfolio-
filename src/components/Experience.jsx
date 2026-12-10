import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Building2
} from 'lucide-react';

export default function Experience() {
  const summaryRows = [
    { label: 'Total Tenure', value: '1+ Year Commercial' },
    { label: 'Client Delivery', value: 'Sri Lanka & New Zealand' },
    { label: 'Version Control', value: 'Zero Merge Conflicts' },
    { label: 'Domains', value: 'Full-Stack · SQL · IoT' },
  ];

  return (
    <section id="experience" className="py-28 border-t border-zinc-800/80 bg-[#09090b] relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Editorial Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-mono font-medium mb-2 flex items-center gap-2">
                <span>03 / Industry Track Record</span>
                <span className="w-8 h-px bg-sky-400/40" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
                Professional Experience
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base mt-3 leading-relaxed">
                Commercial software delivery, international stakeholder collaboration, and mission-critical factory IT operations.
              </p>
            </div>

            {/* Compact Hairline Spec Summary */}
            <div className="rounded-2xl border border-zinc-800/90 bg-[#121215]/70 divide-y divide-zinc-800/80 overflow-hidden">
              {summaryRows.map((row) => (
                <div
                  key={row.label}
                  className="px-4 py-3.5 flex items-center justify-between gap-2 text-xs sm:text-sm"
                >
                  <span className="font-mono text-zinc-500">{row.label}</span>
                  <span className="font-medium text-zinc-200 text-right">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Architectural Timeline Spine */}
          <div className="lg:col-span-8 relative pl-6 sm:pl-10 border-l border-zinc-800 space-y-10">
            {experienceData.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                className="relative"
              >
                {/* Glowing Node on Timeline Spine */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-7 w-4 h-4 rounded-full bg-[#09090b] border-2 border-sky-400 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                </div>

                <SpotlightCard className="p-6 sm:p-8 rounded-3xl bg-[#121215] border border-zinc-800 hover:border-zinc-700 transition-all duration-300 shadow-xl">
                  <div className="relative z-10">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                      <div>
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="text-xs font-mono font-semibold px-3 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                            {exp.type}
                          </span>
                          {exp.subCompany && (
                            <span className="text-xs sm:text-sm text-zinc-400 font-mono flex items-center gap-1.5">
                              <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                              <span>Part of {exp.subCompany}</span>
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                          {exp.role}
                        </h3>

                        <div className="text-sm sm:text-base font-semibold text-zinc-300 mt-1.5 flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-sky-400" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs sm:text-sm font-mono text-zinc-400 shrink-0">
                        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg">
                          <Calendar className="w-3.5 h-3.5 text-sky-400" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    <div className="space-y-3 mb-5 bg-zinc-950/60 p-5 rounded-2xl border border-zinc-800/80">
                      <div className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">
                        Key Deliverables &amp; Impact
                      </div>
                      {exp.highlights.map((bullet, i) => (
                        <div key={i} className="flex items-start gap-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-zinc-800/80">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
