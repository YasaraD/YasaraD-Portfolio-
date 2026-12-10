import React from 'react';
import { Brain, Cpu, Code2, Database, ShieldCheck, Award, BarChart3 } from 'lucide-react';

export default function TechTicker() {
  const capabilityItems = [
    { label: 'Multimodal Deep Learning (ViT + CLIP)', icon: Brain },
    { label: 'BSc (Hons) Computer Science · University of Westminster', icon: Award },
    { label: 'Cross-Lingual NLP (XLM-RoBERTa)', icon: Cpu },
    { label: 'Local-First RAG & Vector Retrieval', icon: Database },
    { label: '89.53% Peak Benchmark Accuracy', icon: ShieldCheck },
    { label: 'Data Analytics & BI Storytelling', icon: BarChart3 },
    { label: 'CIMA Cert BA (In Progress)', icon: Award },
  ];

  const stackTokens = [
    'PyTorch',
    'TensorFlow',
    'HuggingFace Transformers',
    'RoBERTa / XLM-RoBERTa',
    'Vision Transformer (ViT)',
    'CLIP',
    'LangChain',
    'BGE-M3',
    'Chroma DB',
    'Power BI',
    'Scikit-learn',
    'FastAPI',
    'Pandas & NumPy',
    'SQL & R',
  ];

  return (
    <div className="relative w-full overflow-hidden border-y border-zinc-800/80 bg-[#0b0b0e] z-20 select-none">
      {/* Side gradient fades */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#09090b] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#09090b] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Research & Credential Highlights (Forward) */}
      <div className="py-3.5 border-b border-zinc-800/60">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...capabilityItems, ...capabilityItems].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-mono font-medium tracking-wider text-zinc-300 uppercase"
              >
                <Icon className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{item.label}</span>
                <span className="text-zinc-700 ml-4">/</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2: Concrete AI/ML & Analytics Stack (Reverse) */}
      <div className="py-3 bg-[#09090b]/60">
        <div className="animate-marquee-rev flex items-center gap-4 whitespace-nowrap">
          {[...stackTokens, ...stackTokens].map((token, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#121215] border border-zinc-800/80 text-xs font-mono text-zinc-300"
            >
              <Code2 className="w-3.5 h-3.5 text-sky-400/70" />
              <span>{token}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
