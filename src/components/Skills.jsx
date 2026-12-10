import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/portfolioData';
import {
  Cpu,
  BarChart3,
  Server,
  Database,
  Wrench,
  Search
} from 'lucide-react';

export default function Skills() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categoryIcons = {
    'Machine Learning & AI': Cpu,
    'Data & Analytics': BarChart3,
    'Backend & APIs': Server,
    'Databases & Vector Stores': Database,
    'Tools & Practices': Wrench,
  };

  const categories = ['All', ...Object.keys(skillsData)];

  const filteredCategories = Object.entries(skillsData).filter(([category]) => {
    if (selectedCategory === 'All') return true;
    return category === selectedCategory;
  });

  return (
    <section id="skills" className="py-28 border-t border-zinc-800/80 bg-[#09090b] relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="text-xs sm:text-sm uppercase tracking-widest text-sky-400 font-mono font-medium mb-2 flex items-center gap-2">
              <span>04 / Technical Arsenal</span>
              <span className="w-8 h-px bg-sky-400/40" />
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Skills &amp; Capabilities
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg mt-2 max-w-2xl">
              End-to-end technical matrix spanning deep learning, cross-lingual NLP, statistical data analytics, and backend engineering.
            </p>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter tech (e.g. PyTorch, Power BI)..."
              className="w-full pl-10 pr-14 py-3 rounded-2xl bg-[#121215] border border-zinc-800 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-sky-400 transition-colors"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-500 hover:text-white"
              >
                clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs sm:text-sm px-4 py-2 rounded-xl transition-all font-medium ${
                selectedCategory === cat
                  ? 'bg-sky-500/10 border border-sky-500/30 text-sky-300 font-semibold'
                  : 'bg-[#121215] border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Architectural Spec Matrix */}
        <div className="rounded-3xl border border-zinc-800/90 bg-[#121215]/75 divide-y divide-zinc-800/80 overflow-hidden">
          {filteredCategories.map(([category, items], idx) => {
            const Icon = categoryIcons[category] || Cpu;
            const filteredItems = searchTerm
              ? items.filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase()))
              : items;

            if (searchTerm && filteredItems.length === 0) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start hover:bg-zinc-900/30 transition-colors group"
              >
                {/* Left Column: Domain Title */}
                <div className="lg:col-span-4 flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sky-400 group-hover:border-sky-500/30 transition-colors shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                      0{idx + 1} // {filteredItems.length} modules
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                      {category}
                    </h3>
                  </div>
                </div>

                {/* Right Column: Skill Tokens */}
                <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                  {filteredItems.map((skill) => {
                    const isHighlighted = searchTerm && skill.toLowerCase().includes(searchTerm.toLowerCase());
                    return (
                      <span
                        key={skill}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all ${
                          isHighlighted
                            ? 'bg-sky-400 text-zinc-950 font-bold shadow-md'
                            : 'bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600'
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
