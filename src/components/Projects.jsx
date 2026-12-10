import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import { contactConfig } from '../data/contactConfig';
import SpotlightCard from './SpotlightCard';
import {
  ArrowUpRight,
  Github,
  TrendingUp,
  Layers,
  Cpu,
  Brain,
  Database,
  ShieldCheck
} from 'lucide-react';

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'AI & Full-Stack', 'Computer Vision & NLP', 'Generative AI & LLMs', 'NLP & Deep Learning'];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === filter);

  // Monochrome + sky-blue visual benchmark strips per project
  const projectVisuals = {
    insightcast: {
      icon: Cpu,
      label: 'Multi-Task Inference & Benchmark',
      flow: ['Social Stream', 'XLM-RoBERTa + CNN', '83.72% F1'],
      bars: [
        { name: 'XLM-RoBERTa + TextCNN (MTL)', pct: 84, value: '83.72% F1', primary: true },
        { name: 'Single-Task BERT Baseline', pct: 71, value: '71.05% F1', primary: false },
      ],
    },
    truthlens: {
      icon: Brain,
      label: 'Multimodal Fusion vs Text-Only',
      flow: ['Text (RoBERTa)', 'Image (ViT + CLIP)', '89.53% Acc'],
      bars: [
        { name: 'Fusion MLP (RoBERTa + ViT + CLIP)', pct: 90, value: '89.53% Acc', primary: true },
        { name: 'RoBERTa Text-Only Path', pct: 86, value: '85.77% Acc', primary: false },
      ],
    },
    'student-copilot': {
      icon: Database,
      label: 'Grounded Retrieval Pipeline',
      flow: ['Approved Docs (SHA-256)', 'BGE-M3 + Chroma', 'Gemini Cited Answer'],
      bars: [
        { name: 'Document-Grounded Retrieval', pct: 100, value: 'Cited', primary: true },
      ],
    },
    'hate-speech-moderation': {
      icon: ShieldCheck,
      label: 'Imbalanced TSA Corpus (7% Minority Class)',
      flow: ['Twitter Corpus', 'BERT Embeddings', 'CNN N-Gram Head'],
      bars: [
        { name: 'BERT + CNN (Weighted F1)', pct: 98, value: '0.98 F1', primary: true },
        { name: 'BERT + CNN (Macro-F1)', pct: 90, value: '0.90 F1', primary: false },
      ],
    },
  };

  return (
    <section id="projects" className="py-28 border-t border-zinc-800/80 bg-[#09090b] relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <div className="text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-mono font-medium mb-2 flex items-center gap-2">
              <span>02 / Engineering Portfolio</span>
              <span className="w-8 h-px bg-sky-400/40" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Selected AI &amp; Software Work
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg mt-2 max-w-2xl">
              End-to-end multimodal architectures, cross-lingual NLP engines, grounded RAG pipelines, and analytics platforms with verified benchmark performance.
            </p>
          </div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap gap-1 p-1.5 rounded-2xl bg-[#121215] border border-zinc-800 self-start lg:self-auto">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative text-xs sm:text-sm px-3.5 py-1.5 rounded-xl transition-colors font-medium ${
                    active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeProjectFilter"
                      className="absolute inset-0 bg-zinc-800 rounded-xl border border-zinc-700/80 shadow-sm"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => {
            const visual = projectVisuals[project.id];
            const VisualIcon = visual?.icon || Cpu;
            const isHeroSpan = filteredProjects.length >= 3 && idx === 0 && filter === 'All';

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={isHeroSpan ? 'md:col-span-2' : ''}
              >
                <SpotlightCard className="h-full group relative rounded-3xl bg-[#121215] border border-zinc-800/90 hover:border-zinc-700 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-xl overflow-hidden">
                  {/* Top subtle hairline */}
                  <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

                  <div className={`relative z-10 ${isHeroSpan ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start' : ''}`}>
                    {/* Main Narrative Column */}
                    <div className={isHeroSpan ? 'lg:col-span-7' : ''}>
                      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-mono text-zinc-500">
                            0{idx + 1}
                          </span>
                          <span className="text-xs font-mono uppercase tracking-wider text-zinc-300 bg-zinc-900 px-3 py-1 rounded-lg border border-zinc-800 font-semibold">
                            {project.badge}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3.5 py-1 rounded-full">
                          <TrendingUp className="w-3.5 h-3.5" />
                          <span>{project.keyMetric.value}</span>
                        </div>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2 group-hover:text-sky-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-300 font-medium mb-4">
                        {project.subtitle}
                      </p>

                      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-5">
                        {project.description}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-2 mb-5 lg:mb-0">
                        {project.tech.slice(0, isHeroSpan ? 8 : 5).map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-md text-xs font-mono text-zinc-300 bg-zinc-900 border border-zinc-800"
                          >
                            {t}
                          </span>
                        ))}
                        {!isHeroSpan && project.tech.length > 5 && (
                          <span className="px-3 py-1 rounded-md text-xs font-mono text-zinc-500 bg-zinc-900/60">
                            +{project.tech.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Visual Telemetry & Benchmark Panel */}
                    {visual && (
                      <div className={`${isHeroSpan ? 'lg:col-span-5' : 'mt-5'} p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 font-mono text-xs`}>
                        <div className="text-[11px] text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                          <VisualIcon className="w-3.5 h-3.5 text-sky-400" />
                          <span>{visual.label}</span>
                        </div>

                        {/* Pipeline Flow */}
                        <div className="flex flex-wrap items-center gap-1.5 text-zinc-300 mb-4 pb-3 border-b border-zinc-800/80">
                          {visual.flow.map((node, i) => (
                            <React.Fragment key={node}>
                              <span
                                className={`px-2.5 py-1 rounded border ${
                                  i === visual.flow.length - 1
                                    ? 'bg-sky-500/10 border-sky-500/30 text-sky-400 font-semibold'
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-200'
                                }`}
                              >
                                {node}
                              </span>
                              {i < visual.flow.length - 1 && (
                                <span className="text-sky-400/70">→</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>

                        {/* Monochrome + Sky-Blue Benchmark Bars */}
                        <div className="space-y-3">
                          {visual.bars.map((bar) => (
                            <div key={bar.name}>
                              <div className="flex items-center justify-between text-xs mb-1.5">
                                <span className={bar.primary ? 'text-zinc-200' : 'text-zinc-400'}>
                                  {bar.name}
                                </span>
                                <span className={bar.primary ? 'text-sky-400 font-bold' : 'text-zinc-400'}>
                                  {bar.value}
                                </span>
                              </div>
                              <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${bar.pct}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.8, ease: 'easeOut' }}
                                  className={`h-full rounded-full ${
                                    bar.primary ? 'bg-sky-400' : 'bg-zinc-700'
                                  }`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 pt-5 mt-6 border-t border-zinc-800/80 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="flex items-center gap-2 text-sm font-semibold text-white hover:text-sky-400 transition-colors"
                    >
                      <span>Inspect Architecture &amp; Metrics</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl || contactConfig.socials.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                        title="GitHub Repository"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                        title="Open Case Study Modal"
                        aria-label="Open Case Study"
                      >
                        <Layers className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
