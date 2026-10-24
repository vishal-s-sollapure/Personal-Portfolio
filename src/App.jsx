import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#191316] text-[#F0DCE2] selection:bg-[#84445C] selection:text-[#F0DCE2] font-sans antialiased">
      <Navbar />
      <main className="space-y-0">
        <Hero />
        <Skills />
        <Projects />
        <Experience />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
