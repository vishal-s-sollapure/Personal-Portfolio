import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Database, Cpu, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const GROUP_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Database,
  'ai-genai': Cpu,
  tools: Wrench,
};

export default function Skills() {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroup);

  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#0D0B0E] border-b border-[#2B242E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-[#2B242E]">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#D97789]">
              02 / Engineering Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2F6]">
              Skills &amp; Technologies
            </h2>
            <p className="text-sm sm:text-base text-[#A39BA8] leading-relaxed">
              Categorized tools and frameworks applied across full-stack web apps, RAG pipelines, and academic systems.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills by category">
            <button
              type="button"
              onClick={() => setSelectedGroup('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                selectedGroup === 'all'
                  ? 'bg-[#171419] border-[#D97789]/60 text-[#F5F2F6]'
                  : 'bg-transparent border-[#2B242E] text-[#A39BA8] hover:text-[#F5F2F6]'
              }`}
            >
              All
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroup(group.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  selectedGroup === group.id
                    ? 'bg-[#171419] border-[#D97789]/60 text-[#F5F2F6]'
                    : 'bg-transparent border-[#2B242E] text-[#A39BA8] hover:text-[#F5F2F6]'
                }`}
              >
                {group.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleGroups.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="rounded-2xl bg-[#171419] border border-[#2B242E] hover:border-[#D97789]/45 p-6 flex flex-col justify-between space-y-5 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#2B242E]">
                    <div>
                      <h3 className="text-lg font-bold text-[#F5F2F6]">{group.title}</h3>
                      <p className="text-xs text-[#A39BA8] mt-1">{group.subtitle}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0D0B0E] border border-[#2B242E] text-[#D97789] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0B0E] border border-[#2B242E] text-xs font-medium text-[#F5F2F6]"
                      >
                        <span>{item.name}</span>
                        {item.note && (
                          <span className="text-[10px] font-mono text-[#A39BA8]">
                            ({item.note})
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
