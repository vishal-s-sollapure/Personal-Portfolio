import React from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ArrowRight, 
  Bot, 
  Layers,
  Sparkles,
  MapPin,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="about" className="relative min-h-screen pt-32 pb-24 flex items-center justify-center bg-[#191316] overflow-hidden">
      
      {/* Subtle, restrained ambient illumination */}
      <div 
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none opacity-20 blur-[140px] -z-10"
        style={{ background: 'radial-gradient(circle, #84445C 0%, #522838 50%, transparent 80%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Main Hero Column */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-7 text-left"
          >
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#21191D] border border-[#49323C] text-[#C2AEB5] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#BB786D] animate-pulse" />
              <span>Available for Internships &amp; Engineering Roles</span>
            </div>

            {/* Profile Avatar & Intro Heading */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-1">
              <div className="relative shrink-0">
                <div className="p-1 rounded-2xl bg-[#291D23] border border-[#49323C] shadow-lg shadow-black/40">
                  <img
                    src="/profile.jpg"
                    alt="Vishal S Sollapure"
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#84445C] border-2 border-[#191316] flex items-center justify-center text-[10px] text-[#F0DCE2]">
                  ✦
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#BB786D] uppercase tracking-wider">
                  Full-Stack Developer &bull; AI Specialist
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F0DCE2] tracking-tight leading-[1.12]">
                  Vishal S <span className="font-editorial italic font-normal text-[#D6A19A]">Sollapure</span>
                </h1>
                <div className="flex items-center gap-2 text-xs text-[#A18D96] font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[#BB786D]" />
                  <span>{personalInfo.location}</span>
                  <span className="text-[#49323C]">&bull;</span>
                  <span>B.E. CSE (AI &amp; ML)</span>
                </div>
              </div>
            </div>

            {/* Editorial Bio */}
            <p className="text-[#C2AEB5] text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              Specializing in building modern React web architectures, RAG AI systems, and generative applications using the Gemini API and Python. Committed to deliberate design, verified performance, and production-grade engineering.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="btn-primary"
              >
                <span>View Selected Projects</span>
                <ArrowRight className="w-4 h-4 text-[#F0DCE2]" />
              </a>

              <a
                href="#contact"
                className="btn-secondary"
              >
                <span>Get In Touch</span>
              </a>

              <a
                href="#chat-widget"
                onClick={(e) => {
                  e.preventDefault();
                  const chatBtn = document.getElementById('chat-toggle-btn');
                  if (chatBtn) chatBtn.click();
                }}
                className="px-3.5 py-3 rounded-xl bg-[#21191D] hover:bg-[#291D23] text-[#C2AEB5] hover:text-[#F0DCE2] border border-[#49323C] hover:border-[#84445C] transition-all duration-200 text-xs font-medium flex items-center gap-2"
                title="Open AI Assistant"
              >
                <Bot className="w-4 h-4 text-[#BB786D]" />
                <span className="hidden sm:inline">Ask AI</span>
              </a>
            </div>

            {/* Verified Tech Stacks Row */}
            <div className="pt-3 border-t border-[#49323C]/70">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#A18D96] block mb-2">
                Core Competencies
              </span>
              <div className="flex flex-wrap gap-2 text-xs font-mono text-[#C2AEB5]">
                {['React.js', 'Python', 'Gemini API', 'RAG Pipelines', 'Tailwind CSS', 'SQL & DBMS', 'REST APIs', 'Vercel'].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-[#21191D] border border-[#49323C] text-[#C2AEB5]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Channels */}
            <div className="flex items-center gap-3 pt-1 text-xs text-[#A18D96]">
              <span className="font-mono">Direct:</span>
              <a 
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-[#21191D] hover:bg-[#291D23] border border-[#49323C] text-[#C2AEB5] hover:text-[#F0DCE2] transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-[#21191D] hover:bg-[#291D23] border border-[#49323C] text-[#C2AEB5] hover:text-[#F0DCE2] transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href={`mailto:${personalInfo.email}`}
                className="p-2 rounded-lg bg-[#21191D] hover:bg-[#291D23] border border-[#49323C] text-[#C2AEB5] hover:text-[#F0DCE2] transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a 
                href={`tel:${personalInfo.phone}`}
                className="p-2 rounded-lg bg-[#21191D] hover:bg-[#291D23] border border-[#49323C] text-[#C2AEB5] hover:text-[#F0DCE2] transition-colors"
                title="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

          </motion.div>

          {/* Right Column: Architectural Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-[#21191D] border border-[#49323C] p-6 sm:p-7 space-y-6 shadow-2xl shadow-black/50">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#49323C]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#84445C]" />
                  <span className="text-xs font-mono uppercase tracking-wider text-[#F0DCE2] font-semibold">
                    Engineering Overview
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#BB786D] bg-[#291D23] px-2.5 py-0.5 rounded border border-[#49323C]">
                  2026 Active
                </span>
              </div>

              {/* Three Structural Pillars */}
              <div className="space-y-4">
                
                <div className="p-3.5 rounded-xl bg-[#291D23] border border-[#49323C]/80 space-y-1.5 transition-colors hover:border-[#84445C]/60">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#F0DCE2] flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-[#BB786D]" />
                      GenAI &amp; RAG Pipelines
                    </span>
                    <span className="text-[10px] font-mono text-[#A18D96]">Gemini API</span>
                  </div>
                  <p className="text-xs text-[#A18D96] leading-relaxed">
                    Production document retrieval architectures, context embedding pipelines, and deterministic schema enforcement using Pydantic.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#291D23] border border-[#49323C]/80 space-y-1.5 transition-colors hover:border-[#84445C]/60">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#F0DCE2] flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-[#BB786D]" />
                      Frontend Architecture
                    </span>
                    <span className="text-[10px] font-mono text-[#A18D96]">React &bull; Tailwind</span>
                  </div>
                  <p className="text-xs text-[#A18D96] leading-relaxed">
                    Modular UI component hierarchies, responsive CSS design systems, dynamic state transitions, and accessible interactions.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#291D23] border border-[#49323C]/80 space-y-1.5 transition-colors hover:border-[#84445C]/60">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#F0DCE2] flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#BB786D]" />
                      Backend &amp; Data Relational
                    </span>
                    <span className="text-[10px] font-mono text-[#A18D96]">Python &bull; SQL</span>
                  </div>
                  <p className="text-xs text-[#A18D96] leading-relaxed">
                    Structured relational schema design, RESTful service endpoints, automated validations, and cloud deployment on Vercel.
                  </p>
                </div>

              </div>

              {/* Verified Metrics Counter */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-[#291D23] border border-[#49323C]">
                  <div className="text-2xl font-bold font-editorial text-[#F0DCE2]">4+</div>
                  <div className="text-[11px] font-mono text-[#A18D96]">Production Projects</div>
                </div>
                <div className="p-3 rounded-xl bg-[#291D23] border border-[#49323C]">
                  <div className="text-2xl font-bold font-editorial text-[#BB786D]">3</div>
                  <div className="text-[11px] font-mono text-[#A18D96]">Internship Programs</div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
