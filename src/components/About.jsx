import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Code2,
  Server,
  CheckCircle2,
  ArrowUpRight,
  Terminal,
  Plus,
  Minus
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function About() {
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      id: 'ai-ml',
      code: '01',
      title: 'Machine Learning & AI Architecture',
      icon: Brain,
      tag: 'Research & Deployment',
      metric: '89.53% Peak Accuracy',
      summary:
        'Specialized in multimodal neural networks (ViT + CLIP), cross-lingual NLP with XLM-RoBERTa, multi-task learning, and local-first grounded RAG systems.',
      highlights: [
        'Trained dual-phase XLM-RoBERTa + TextCNN multi-task models beating single-task BERT by 12.67%',
        'Multimodal fusion combining RoBERTa, Vision Transformer (ViT), and CLIP representations',
        'Document-grounded RAG with SHA-256 change detection and Chroma vector store',
      ],
      technologies: ['PyTorch', 'HuggingFace', 'RoBERTa', 'ViT & CLIP', 'LangChain', 'Chroma DB'],
    },
    {
      id: 'analytics',
      code: '02',
      title: 'Data Analytics & Business Intelligence',
      icon: Server,
      tag: 'Telemetry & Decision Support',
      metric: '500+ Batch / 2 min',
      summary:
        'Transforming noisy, multilingual, and enterprise datasets into statistical signals, automated confidence thresholds, and executive Power BI dashboards.',
      highlights: [
        'Built Power BI dashboards surfaced directly from real-time MongoDB sentiment pipelines',
        'Automated retraining workflows triggered on high-confidence predictions (>80%)',
        'Combining technical CS mastery with financial & managerial analytics (CIMA Cert BA)',
      ],
      technologies: ['Power BI', 'Python', 'Pandas', 'SQL', 'R', 'NumPy', 'Matplotlib'],
    },
    {
      id: 'fullstack',
      code: '03',
      title: 'Production APIs & Enterprise Systems',
      icon: Code2,
      tag: 'End-to-End Delivery',
      metric: '1+ Year Industry Exp',
      summary:
        'Packaging ML models and business logic into low-latency FastAPI/Flask services, clean React frontends, and reliable industrial IT infrastructure.',
      highlights: [
        'Sole engineer behind a complete plantation enterprise management platform (Laravel + MySQL)',
        'Served low-latency multimodal inference through FastAPI + React/Vite interfaces',
        'Maintained continuous industrial IoT scanner networks at Ceylon Tobacco Company (BAT)',
      ],
      technologies: ['FastAPI', 'Flask', 'React.js', 'Vite', 'Laravel', 'MySQL', 'Git Workflows'],
    },
  ];

  const dossierRows = [
    { key: 'Academic Degree', value: 'BSc (Hons) CS · University of Westminster' },
    { key: 'Finance & Strategy', value: 'CIMA Cert BA (BA1–BA4 Studying)' },
    { key: 'Commercial Record', value: '1+ Year Enterprise & Industrial IT' },
    { key: 'Primary Focus', value: 'ML Engineering · NLP · Data Analytics' },
  ];

  return (
    <section id="about" className="py-24 border-t border-zinc-800/80 bg-[#09090b] relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Column: Editorial Manifesto + Architectural Dossier Table */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-mono font-medium mb-3 flex items-center gap-2">
                <span>01 / Philosophy &amp; Background</span>
                <span className="w-8 h-px bg-sky-400/40" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.08]">
                Research Rigor. <br />
                <span className="text-zinc-500 font-semibold">Production Discipline.</span>
              </h2>
            </div>

            <blockquote className="pl-4 border-l-2 border-sky-400/70 text-base sm:text-lg text-zinc-300 leading-relaxed">
              &ldquo;I bridge the gap between deep learning experimentation and measurable analytical systems—turning raw multimodal and text data into decisions teams can trust.&rdquo;
            </blockquote>

            {/* Hairline Dossier Readout Table */}
            <div className="rounded-2xl border border-zinc-800/90 bg-[#121215]/70 divide-y divide-zinc-800/80 overflow-hidden">
              <div className="px-4 py-3 bg-zinc-950/60 flex items-center justify-between text-xs font-mono text-zinc-500">
                <span className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-sky-400" />
                  <span>PROFILE_SPEC.YAML</span>
                </span>
                <span className="text-sky-400">VERIFIED</span>
              </div>
              {dossierRows.map((row) => (
                <div
                  key={row.key}
                  className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs sm:text-sm"
                >
                  <span className="font-mono text-zinc-500">{row.key}</span>
                  <span className="font-medium text-zinc-200">{row.value}</span>
                </div>
              ))}
            </div>

            {/* Compact Opportunity Strip */}
            <a
              href="#contact"
              className="group flex items-center justify-between p-5 rounded-2xl bg-[#121215] border border-zinc-800 hover:border-sky-500/40 transition-all"
            >
              <div>
                <div className="text-sm font-semibold text-white">Seeking Graduate Opportunities</div>
                <div className="text-xs font-mono text-zinc-400 mt-0.5">
                  AI / ML Engineer • Data Science • Data Analytics
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-white text-zinc-950 group-hover:bg-sky-400 transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </a>
          </div>

          {/* Right Column: Interactive Architectural Discipline Accordion */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-800/80">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-wider text-zinc-500">
                Core Disciplines
              </span>
              <span className="text-xs font-mono text-sky-400">
                Click row to expand
              </span>
            </div>

            <div className="rounded-2xl border border-zinc-800/90 bg-[#121215]/70 divide-y divide-zinc-800/80 overflow-hidden">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = activeTab === idx;

                return (
                  <SpotlightCard
                    key={pillar.id}
                    onClick={() => setActiveTab(idx)}
                    className={`p-6 sm:p-8 cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#141418]' : 'hover:bg-zinc-900/40'
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div
                            className={`p-3 rounded-xl border transition-colors shrink-0 mt-0.5 ${
                              isSelected
                                ? 'bg-sky-500/10 border-sky-500/30 text-sky-400'
                                : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-1">
                              <span className="text-sky-400">{pillar.code}</span>
                              <span>//</span>
                              <span>{pillar.tag}</span>
                            </div>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                              {pillar.title}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono font-semibold text-sky-400">
                            {pillar.metric}
                          </span>
                          <span className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400">
                            {isSelected ? <Minus className="w-4 h-4 text-sky-400" /> : <Plus className="w-4 h-4" />}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mt-3">
                        {pillar.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-5 mt-5 border-t border-zinc-800/80 space-y-3">
                              <div className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                                Verified Deliverables
                              </div>
                              {pillar.highlights.map((h, i) => (
                                <div key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                                  <span>{h}</span>
                                </div>
                              ))}

                              <div className="pt-2 flex flex-wrap gap-2">
                                {pillar.technologies.map((t) => (
                                  <span
                                    key={t}
                                    className="px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
