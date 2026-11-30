import React from 'react';
import { Mail, MapPin, Github, Linkedin, ArrowUp, ArrowUpRight, Copy } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onCopyEmail }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#0D0B0E] pt-20 pb-12 relative overflow-hidden">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[560px] h-[240px] pointer-events-none opacity-15 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #D97789 0%, #C88A73 50%, transparent 75%)' }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Contact Card */}
        <div className="rounded-2xl bg-[#171419] border border-[#2B242E] p-7 sm:p-10 mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D97789]">
                <span className="w-2 h-2 rounded-full bg-[#D97789]" aria-hidden="true" />
                <span>05 / Get In Touch</span>
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F5F2F6]">
                Have a problem worth building?
              </h2>

              <p className="text-sm sm:text-base text-[#A39BA8] max-w-xl leading-relaxed">
                I&apos;m open to internship opportunities, collaborations, and interesting engineering conversations.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${personalInfo.email}?subject=Hello%20Vishal%20-%20Portfolio%20Inquiry`}
                  className="btn-primary text-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Email</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onCopyEmail?.()}
                  className="btn-secondary text-sm"
                >
                  <Copy className="w-4 h-4 text-[#D97789]" />
                  <span>{personalInfo.email}</span>
                </button>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="lg:col-span-5 rounded-xl bg-[#0D0B0E] border border-[#2B242E] p-5 sm:p-6 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C88A73]">
                Direct Links &amp; Location
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#A39BA8]">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#D97789] shrink-0" />
                  <span>Bengaluru, Karnataka, India</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#D97789] shrink-0" />
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-[#F5F2F6] hover:text-[#D97789] transition-colors truncate"
                  >
                    {personalInfo.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[#C88A73] shrink-0" />
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F2F6] hover:text-[#D97789] transition-colors truncate"
                  >
                    github.com/vishal-s-sollapure
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[#C88A73] shrink-0" />
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F2F6] hover:text-[#D97789] transition-colors truncate"
                  >
                    linkedin.com/in/vishal-s-sollapure-0bb4b2384
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Footer Row */}
        <div className="pt-8 border-t border-[#2B242E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A39BA8]">
          <div className="space-y-1">
            <p className="font-display font-semibold text-[#F5F2F6]">
              Vishal S Sollapure<span className="text-[#D97789]">.</span>
            </p>
            <p className="font-mono text-[11px] text-[#A39BA8]">
              &copy; {new Date().getFullYear()} Vishal S Sollapure &bull; Bengaluru, India
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a href="#projects" className="hover:text-[#F5F2F6] transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-[#F5F2F6] transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-[#F5F2F6] transition-colors">
              Experience
            </a>
            <a href="#achievements" className="hover:text-[#F5F2F6] transition-colors">
              Achievements
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#171419] border border-[#2B242E] hover:border-[#D97789]/55 text-[#F5F2F6] transition-colors"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3 h-3 text-[#D97789]" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
