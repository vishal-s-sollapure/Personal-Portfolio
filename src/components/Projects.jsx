import React from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight, Layers, Server } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 bg-[#0D0B0E] border-b border-[#2B242E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-12 border-b border-[#2B242E]">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#D97789]">
              01 / Featured Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2F6]">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base text-[#A39BA8] leading-relaxed">
              Four engineering builds spanning full-stack web platforms, retrieval-augmented AI systems, data valuation, and speech-to-task automation.
            </p>
          </div>
          <span className="text-xs font-mono text-[#A39BA8] px-3 py-1.5 rounded-lg bg-[#171419] border border-[#2B242E] self-start md:self-end">
            4 Selected Systems
          </span>
        </div>

        {/* Two-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project, index) => {
            const isLive = project.status === 'Live';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group rounded-2xl bg-[#171419] border border-[#2B242E] hover:border-[#D97789]/55 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  {/* Category & Status Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#C88A73]">
                      {project.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                        isLive
                          ? 'bg-[#D97789]/10 border-[#D97789]/35 text-[#F5F2F6]'
                          : 'bg-[#0D0B0E] border-[#2B242E] text-[#A39BA8]'
                      }`}
                    >
                      {isLive && <span className="w-1.5 h-1.5 rounded-full bg-[#D97789]" aria-hidden="true" />}
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F5F2F6] group-hover:text-[#D97789] transition-colors">
                    {project.title}
                  </h3>

                  {/* Problem & Solution */}
                  <div className="space-y-2.5 text-sm leading-relaxed">
                    <p className="text-[#A39BA8]">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F2F6] mr-2">
                        Problem:
                      </span>
                      {project.problem}
                    </p>
                    <p className="text-[#F5F2F6]/90">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#C88A73] mr-2">
                        Solution:
                      </span>
                      {project.solution}
                    </p>
                  </div>

                  {/* Architecture Note */}
                  <div className="rounded-xl bg-[#0D0B0E]/80 border border-[#2B242E] p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#D97789]">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Architecture &amp; Engineering Notes</span>
                    </div>
                    <p className="text-xs text-[#A39BA8] leading-relaxed">
                      {project.architectureNote}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 pt-1">
                      {project.highlights.map((item) => (
                        <li key={item} className="text-[11px] text-[#A39BA8] flex items-start gap-1.5">
                          <span className="text-[#C88A73] mt-0.5" aria-hidden="true">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack & Links */}
                <div className="pt-5 mt-5 border-t border-[#2B242E] space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#0D0B0E] border border-[#2B242E] text-[11px] font-mono text-[#A39BA8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-[#D97789] to-[#C88A73] text-[#0D0B0E] hover:brightness-105 transition-all"
                      >
                        <span>Live App</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#0D0B0E] border border-[#2B242E] hover:border-[#D97789]/55 text-[#F5F2F6] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5 text-[#D97789]" />
                        <span>Source</span>
                      </a>
                    )}

                    {project.backendUrl && (
                      <a
                        href={project.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#0D0B0E] border border-[#2B242E] hover:border-[#C88A73]/55 text-[#A39BA8] hover:text-[#F5F2F6] transition-colors"
                      >
                        <Server className="w-3.5 h-3.5 text-[#C88A73]" />
                        <span>API</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
