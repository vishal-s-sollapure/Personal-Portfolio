import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Skills', href: '#skills', id: 'skills' },
];

export default function Navbar({ onNotify }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const triggerY = window.innerHeight * 0.35;
      let current = '';
      for (const item of navLinks) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY && rect.bottom >= 100) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleResumeClick = (e) => {
    if (!personalInfo.resumeUrl) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onNotify?.({
        title: 'Resume PDF available on request',
        description: `No public PDF is linked yet. Email ${personalInfo.email} for the latest copy.`,
        variant: 'info',
        action: {
          label: 'Request via Email →',
          href: `mailto:${personalInfo.email}?subject=Resume%20Request%20-%20Vishal%20S%20Sollapure`,
        },
      });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#0D0B0E]/90 border-[#2B242E] backdrop-blur-md shadow-lg shadow-black/25'
          : 'bg-[#0D0B0E]/75 border-[#2B242E]/60 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Monogram + Name */}
        <a
          href="#top"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Vishal S Sollapure home"
        >
          <span className="w-8 h-8 rounded-lg bg-[#171419] border border-[#2B242E] group-hover:border-[#D97789]/60 flex items-center justify-center font-display text-sm font-bold tracking-tight text-[#F5F2F6] transition-colors">
            VS<span className="text-[#D97789]">.</span>
          </span>
          <span className="font-display font-semibold text-sm sm:text-base tracking-tight text-[#F5F2F6] group-hover:text-[#D97789] transition-colors">
            Vishal S Sollapure
          </span>
        </a>

        {/* Right: Desktop Nav + Resume */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#F5F2F6]'
                    : 'text-[#A39BA8] hover:text-[#F5F2F6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[#D97789]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}

          <div className="w-px h-5 bg-[#2B242E] mx-2" aria-hidden="true" />

          {personalInfo.resumeUrl ? (
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-[#171419] border border-[#2B242E] hover:border-[#D97789]/60 text-[#F5F2F6] transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#D97789]" />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleResumeClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-[#171419] border border-[#2B242E] hover:border-[#D97789]/60 text-[#F5F2F6] transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#D97789]" />
              <span>Resume</span>
            </button>
          )}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg bg-[#171419] border border-[#2B242E] text-[#A39BA8] hover:text-[#F5F2F6] transition-colors"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden overflow-hidden border-t border-[#2B242E] bg-[#0D0B0E]/95 backdrop-blur-md"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1.5">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#171419] text-[#F5F2F6] border border-[#2B242E]'
                        : 'text-[#A39BA8] hover:text-[#F5F2F6] hover:bg-[#171419]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-2 mt-1 border-t border-[#2B242E]">
                {personalInfo.resumeUrl ? (
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#171419] border border-[#2B242E] text-[#F5F2F6]"
                  >
                    <FileText className="w-4 h-4 text-[#D97789]" />
                    <span>Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleResumeClick}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#171419] border border-[#2B242E] text-[#F5F2F6]"
                  >
                    <FileText className="w-4 h-4 text-[#D97789]" />
                    <span>Resume</span>
                  </button>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
