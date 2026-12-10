import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Compass,
  Cpu,
  Mail,
  FileText,
  Github,
  Linkedin,
  Copy,
  Check,
  X
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { contactConfig } from '../data/contactConfig';

export default function CommandPalette({ isOpen, onClose, onSelectProject }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const actions = useMemo(() => {
    const navItems = [
      { id: 'nav-about', group: 'Navigate', label: 'About & Engineering Philosophy', hint: '#about', icon: Compass, run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-projects', group: 'Navigate', label: 'Selected AI & ML Work', hint: '#projects', icon: Compass, run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-experience', group: 'Navigate', label: 'Professional Experience', hint: '#experience', icon: Compass, run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-skills', group: 'Navigate', label: 'Skills & Technical Matrix', hint: '#skills', icon: Compass, run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-education', group: 'Navigate', label: 'Education & CIMA Cert BA', hint: '#education', icon: Compass, run: () => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Direct Channels', hint: '#contact', icon: Compass, run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
    ];

    const projectItems = projectsData.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Inspect AI/ML Project',
      label: `${p.title} — ${p.keyMetric.value}`,
      hint: p.badge,
      icon: Cpu,
      run: () => onSelectProject(p),
    }));

    const quickItems = [
      {
        id: 'act-cv',
        group: 'Quick Actions',
        label: 'Download Verified CV (PDF)',
        hint: 'PDF',
        icon: FileText,
        run: () => window.open(contactConfig.resume.url, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-copy',
        group: 'Quick Actions',
        label: `Copy Email (${contactConfig.email.address})`,
        hint: 'Clipboard',
        icon: Copy,
        keepOpen: true,
        run: () => {
          navigator.clipboard?.writeText(contactConfig.email.address);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: `Open GitHub (${contactConfig.socials.github.handle})`,
        hint: 'External',
        icon: Github,
        run: () => window.open(contactConfig.socials.github.url, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: Linkedin,
        run: () => window.open(contactConfig.socials.linkedin.url, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-mail',
        group: 'Quick Actions',
        label: 'Compose Email',
        hint: 'Mail',
        icon: Mail,
        run: () => { window.location.href = contactConfig.email.mailto; },
      },
    ];

    return [...projectItems, ...navItems, ...quickItems];
  }, [onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const item = filtered[selectedIndex];
        item.run();
        if (!item.keepOpen) onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center pt-[14vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative w-full max-w-xl rounded-2xl bg-[#121215] border border-zinc-800 shadow-2xl overflow-hidden z-10"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800/90">
              <Search className="w-4 h-4 text-sky-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, inspect ML project, or run action..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-sans"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-md text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-zinc-500">
                  No matching command or project.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  const isCopiedItem = item.id === 'act-copy' && copied;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.run();
                        if (!item.keepOpen) onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                        active
                          ? 'bg-zinc-800/90 text-white'
                          : 'text-zinc-300 hover:bg-zinc-900/80'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-1.5 rounded-lg border ${
                          active
                            ? 'bg-sky-500/10 border-sky-500/30 text-sky-400'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                        }`}>
                          {isCopiedItem ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Icon className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div className="truncate">
                          <div className="text-xs sm:text-sm font-medium truncate">
                            {isCopiedItem ? 'Copied email to clipboard!' : item.label}
                          </div>
                          <div className="text-[10px] font-mono text-zinc-500">
                            {item.group}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                          {item.hint}
                        </span>
                        {active && <ArrowRight className="w-3.5 h-3.5 text-sky-400" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-zinc-800/90 bg-zinc-950/60 flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="text-sky-400/80">YD // Command Index</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
