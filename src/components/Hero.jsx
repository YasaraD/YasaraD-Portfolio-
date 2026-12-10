import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  MessageCircle,
  Terminal
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { contactConfig } from '../data/contactConfig';
import SpotlightCard from './SpotlightCard';

export default function Hero() {
  const handleCvClick = (e) => {
    if (!contactConfig.resume.available) {
      e.preventDefault();
      const requestUrl = `mailto:${contactConfig.email.address}?subject=${encodeURIComponent(contactConfig.resume.requestSubject)}&body=${encodeURIComponent(`Hi ${contactConfig.shortName},\n\nI was reviewing your portfolio and would like to request an updated copy of your CV / Resume.\n\nThank you!`)}`;
      window.location.href = requestUrl;
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-36 md:pb-24 overflow-hidden bg-dot-grid">
      {/* Radial fade mask so dot-grid emerges cleanly around the center */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-transparent to-[#09090b] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#09090b_78%)] pointer-events-none" />

      {/* Ambient Monochrome + Sky Glow */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[560px] h-[320px] bg-sky-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Top Engineering Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center gap-3 mb-9"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#121215]/90 border border-zinc-800 text-xs sm:text-sm font-mono text-zinc-300 backdrop-blur-md">
            {/* Live Signal Wave Bars */}
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              <span className="w-[2px] h-2 bg-emerald-400 rounded-full animate-wave-1" />
              <span className="w-[2px] h-3.5 bg-emerald-400 rounded-full animate-wave-2" />
              <span className="w-[2px] h-2 bg-emerald-400 rounded-full animate-wave-3" />
            </span>
            <span>{contactConfig.status}</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121215]/60 border border-zinc-800/80 text-xs sm:text-sm font-mono text-zinc-400">
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span>AI / ML Engineering &amp; Data Analytics</span>
            <span className="inline-block w-1.5 h-4 bg-sky-400/80 animate-cursor" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Main Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Statement */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-2.5 mb-7"
            >
              <div className="text-xs sm:text-sm font-mono uppercase tracking-widest text-sky-400 font-semibold flex items-center gap-2.5">
                <span>{contactConfig.name}</span>
                <span className="w-6 h-px bg-sky-400/40" />
                <span className="text-zinc-400 font-normal">AI, ML &amp; Data Analytics</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-[76px] font-extrabold tracking-tight text-white leading-[1.03]">
                Architecting <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
                  Intelligent AI
                </span>{' '}
                <span className="text-zinc-600 font-normal">&amp;</span> <br />
                <span className="text-sky-400">Analytical Systems.</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg lg:text-xl text-zinc-400 leading-relaxed max-w-2xl mb-9"
            >
              Computer Science graduate specialized in end-to-end Machine Learning, multimodal neural fusion (<strong className="text-zinc-200 font-semibold">ViT + CLIP</strong>), cross-lingual NLP, grounded RAG pipelines, and <strong className="text-zinc-200 font-semibold">Data Analytics</strong>.
            </motion.p>

            {/* Primary CTA Cluster */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-9"
            >
              <a
                href="#projects"
                className="group flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-zinc-950 font-semibold text-sm sm:text-base hover:bg-sky-400 transition-all duration-200 shadow-xl shadow-white/5"
              >
                <span>Explore Featured Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#121215] border border-zinc-800 text-zinc-200 font-medium text-sm sm:text-base hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-200"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>

              <a
                href={contactConfig.resume.url}
                onClick={handleCvClick}
                target={contactConfig.resume.available ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#121215]/90 border border-sky-500/30 text-sky-400 hover:bg-sky-500/10 hover:border-sky-400 transition-all duration-200 text-sm sm:text-base font-medium"
                title={contactConfig.resume.available ? 'Download CV PDF' : 'Request CV via email'}
              >
                <Download className="w-4 h-4" />
                <span>{contactConfig.resume.available ? 'Download CV' : 'Request CV'}</span>
              </a>
            </motion.div>

            {/* Direct Channels Bar */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-6 border-t border-zinc-800/80 w-full"
            >
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider mr-1">
                Channels:
              </span>

              <a
                href={contactConfig.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-[#121215] border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
                title={`GitHub (${contactConfig.socials.github.handle})`}
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={contactConfig.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-[#121215] border border-zinc-800 text-zinc-400 hover:text-sky-400 hover:border-sky-500/30 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={contactConfig.socials.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Direct Message"
                className="p-2.5 rounded-xl bg-[#121215] border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                title="WhatsApp Direct Message"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={contactConfig.email.mailto}
                aria-label="Direct Email"
                className="p-2.5 rounded-xl bg-[#121215] border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
                title={`Email: ${contactConfig.email.address}`}
              >
                <Mail className="w-4 h-4" />
              </a>

              <div className="h-4 w-px bg-zinc-800 mx-1 hidden sm:block" />

              <div className="hidden sm:flex items-center gap-1.5 text-sm font-mono text-zinc-400">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <span>{contactConfig.location.display}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Architectural Portrait Card (no top overlays, placed higher) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:self-start lg:-mt-6 xl:-mt-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="relative w-full max-w-sm lg:max-w-[420px]"
            >
              {/* Blueprint Registration Crosshairs */}
              <div className="absolute -top-2.5 -left-2.5 text-zinc-600 font-mono text-xs select-none">┌</div>
              <div className="absolute -top-2.5 -right-2.5 text-zinc-600 font-mono text-xs select-none">┐</div>
              <div className="absolute -bottom-2.5 -left-2.5 text-zinc-600 font-mono text-xs select-none">└</div>
              <div className="absolute -bottom-2.5 -right-2.5 text-zinc-600 font-mono text-xs select-none">┘</div>

              <SpotlightCard className="rounded-3xl p-2.5 bg-gradient-to-b from-zinc-800/70 via-[#121215] to-[#09090b] border border-zinc-800 shadow-2xl group">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-zinc-950">
                  <img
                    src={personalInfo.photo}
                    alt={contactConfig.name}
                    className="w-full h-full object-cover object-top filter contrast-[1.03] group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />

                  {/* Bottom gradient legibility mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/20 to-transparent pointer-events-none" />

                  {/* Bottom Profile Deck */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-zinc-950/85 border border-white/10 backdrop-blur-md">
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <div className="text-base font-bold text-white tracking-tight">{contactConfig.name}</div>
                        <div className="text-xs text-zinc-400 font-mono">BSc (Hons) Computer Science</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-xs font-mono text-zinc-400">
                      <span className="text-sky-400">University of Westminster</span>
                      <span>1+ Yr Industry Exp</span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>

        {/* Architectural Hairline Metric Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="mt-16 rounded-2xl border border-zinc-800/90 bg-[#121215]/75 backdrop-blur-sm overflow-hidden grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-800/90"
        >
          {personalInfo.metrics.map((metric, idx) => (
            <SpotlightCard
              key={idx}
              className="p-6 sm:p-7 group transition-colors hover:bg-zinc-900/40"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                  {metric.label}
                </span>
                <span className="text-xs font-mono text-zinc-600 group-hover:text-sky-400 transition-colors">
                  0{idx + 1}
                </span>
              </div>
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-sky-300 transition-colors">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400 font-mono mt-1.5">{metric.subtext}</div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
