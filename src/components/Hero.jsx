import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Copy, Check, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import CodeEditorVisual from './CodeEditorVisual';

export default function Hero({ onCopyEmail }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await onCopyEmail?.();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#2B242E] bg-[#0D0B0E]"
    >
      {/* Ambient lighting & subtle background grid */}
      <div className="absolute inset-0 ambient-grid opacity-35 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-24 left-1/3 w-[620px] h-[340px] rounded-full pointer-events-none opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #D97789 0%, #C88A73 45%, transparent 75%)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#171419] border border-[#2B242E] text-[11px] font-mono tracking-wider text-[#F5F2F6]">
              <span className="w-2 h-2 rounded-full bg-[#D97789] animate-pulse" aria-hidden="true" />
              <span>{personalInfo.availability}</span>
            </div>

            {/* Headings */}
            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#F5F2F6] leading-[1.12]">
                {personalInfo.heroHeadline}
              </h1>
              <p className="text-lg sm:text-xl font-display font-medium bg-gradient-to-r from-[#D97789] to-[#C88A73] bg-clip-text text-transparent">
                {personalInfo.title}
              </p>
            </div>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-[#A39BA8] leading-relaxed max-w-xl">
              {personalInfo.heroDescription}
            </p>

            {/* Location & Academic Line */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-[#A39BA8]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C88A73]" />
                <span>{personalInfo.location}</span>
              </span>
              <span className="text-[#2B242E]" aria-hidden="true">|</span>
              <span>B.E. CSE (AI &amp; ML), 2025–2028</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#projects" className="btn-primary text-sm">
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Github className="w-4 h-4 text-[#D97789]" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Linkedin className="w-4 h-4 text-[#C88A73]" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary text-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#D97789]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A39BA8]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive Code Editor */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <CodeEditorVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
