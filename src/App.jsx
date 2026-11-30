import React, { useState, useCallback, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Toast from './components/Toast';
import { personalInfo } from './data/portfolioData';

export default function App() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback(({ title, description, variant = 'success', action = null }) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const id = Date.now();
    setToast({ id, title, description, variant, action });
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, 3800);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = personalInfo.email;
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      showToast({
        title: 'Email copied to clipboard',
        description: email,
        variant: 'success',
      });
    } else {
      showToast({
        title: 'Copy unavailable',
        description: `Email directly at ${email}`,
        variant: 'info',
      });
    }
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0D0B0E] text-[#F5F2F6] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#171419] focus:border focus:border-[#D97789] focus:text-[#F5F2F6] focus:text-xs focus:font-mono"
        >
          Skip to main content
        </a>

        <Navbar onNotify={showToast} />

        <main id="main-content">
          <Hero onCopyEmail={handleCopyEmail} />
          <Projects />
          <Skills />
          <Experience />
          <Achievements />
        </main>

        <Footer onCopyEmail={handleCopyEmail} />
        <ChatWidget />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
