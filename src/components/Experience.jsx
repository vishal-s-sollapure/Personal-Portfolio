import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Sparkles, MapPin } from 'lucide-react';
import {
  educationEntries,
  learningEntries,
  hackathonAndBuildHighlights,
} from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 bg-[#0D0B0E] border-b border-[#2B242E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-12 border-b border-[#2B242E]">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#D97789]">
              03 / Background &amp; Builds
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2F6]">
              Education, Learning &amp; Hackathons
            </h2>
            <p className="text-sm sm:text-base text-[#A39BA8] leading-relaxed">
              Academic foundation, structured GenAI development track, and hackathon or project engineering highlights.
            </p>
          </div>
          <span className="text-xs font-mono text-[#A39BA8] px-3 py-1.5 rounded-lg bg-[#171419] border border-[#2B242E] self-start md:self-end">
            2025 – 2028
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Timeline: Education & Learning Track */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative pl-6 border-l border-[#2B242E] space-y-6">
              {/* Education */}
              {educationEntries.map((edu) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35 }}
                  className="relative rounded-2xl bg-[#171419] border border-[#2B242E] p-6 space-y-3"
                >
                  <span
                    className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-[#D97789] ring-4 ring-[#0D0B0E]"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#D97789]">
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" />
                      Education
                    </span>
                    <span className="text-[#A39BA8]">{edu.period}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F2F6] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#C88A73]">{edu.institution}</p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A39BA8]">
                    <MapPin className="w-3.5 h-3.5 text-[#D97789]" />
                    <span>{edu.location}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A39BA8] leading-relaxed">
                    {edu.details}
                  </p>
                </motion.div>
              ))}

              {/* Learning & Development */}
              {learningEntries.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: 0.08 }}
                  className="relative rounded-2xl bg-[#171419] border border-[#2B242E] p-6 space-y-3"
                >
                  <span
                    className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-[#C88A73] ring-4 ring-[#0D0B0E]"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#C88A73]">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      {item.category}
                    </span>
                    <span className="text-[#A39BA8]">{item.period}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F2F6]">{item.program}</h3>
                  <p className="text-sm font-medium text-[#F5F2F6]/85">{item.role}</p>
                  <p className="text-xs sm:text-sm text-[#A39BA8] leading-relaxed">
                    {item.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Hackathon & Project Highlights */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A39BA8] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D97789]" />
              <span>Hackathon &amp; Technical Build Highlights</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hackathonAndBuildHighlights.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl bg-[#171419] border border-[#2B242E] hover:border-[#D97789]/45 p-5 flex flex-col justify-between space-y-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-[#0D0B0E] border border-[#2B242E] text-[#C88A73]">
                        {item.category}
                      </span>
                      <span className="text-[#A39BA8]">{item.period}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#F5F2F6] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#A39BA8] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#2B242E]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-[#0D0B0E] border border-[#2B242E] text-[10px] font-mono text-[#A39BA8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
