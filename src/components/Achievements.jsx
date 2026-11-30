import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, FileBadge } from 'lucide-react';
import { achievementsAndCertifications } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-20 bg-[#0D0B0E] border-b border-[#2B242E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-[#2B242E]">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#D97789]">
              04 / Milestones &amp; Credentials
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F2F6]">
              Achievements &amp; Certifications
            </h2>
          </div>
          <p className="text-xs font-mono text-[#A39BA8]">
            Hackathons, shipped builds &amp; verified learning milestones
          </p>
        </div>

        {/* Compact 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievementsAndCertifications.map((entry, idx) => {
            const Icon = entry.isPlaceholder ? FileBadge : entry.type === 'Hackathon' ? Award : CheckCircle2;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`rounded-2xl p-5 border transition-colors ${
                  entry.isPlaceholder
                    ? 'bg-[#171419]/60 border-dashed border-[#2B242E]'
                    : 'bg-[#171419] border-[#2B242E] hover:border-[#D97789]/45'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono text-[#C88A73]">
                    <Icon className="w-3.5 h-3.5 text-[#D97789]" />
                    <span>{entry.type}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#A39BA8]">{entry.period}</span>
                </div>

                <h3 className="text-base font-bold text-[#F5F2F6]">{entry.title}</h3>
                <p className="text-xs font-medium text-[#D97789] mt-0.5">{entry.subtitle}</p>
                <p className="text-xs text-[#A39BA8] leading-relaxed mt-2">{entry.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
