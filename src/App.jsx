import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Copy, Check, Code2, BrainCircuit, Database, Layers3, MapPin, GraduationCap, BriefcaseBusiness, Sparkles, ExternalLink, Menu, X } from 'lucide-react';

const email = 'vishalssollapure@gmail.com';
const github = 'https://github.com/vishal-s-sollapure';
const linkedin = 'https://linkedin.com/in/vishal-s-sollapure-0bb4b2384';

const projects = [
  { number:'01', name:'EstateIQ AI', type:'AI / DATA ENGINEERING', status:'In development', description:'A Bengaluru-focused property valuation engine designed to turn real-estate data into explainable valuation insights.', note:'Engineering focus: deterministic inference, clean data handling and a distributable Python package.', stack:['Python','Pydantic','Machine Learning','Data Engineering'], github:'https://github.com/vishal-s-sollapure/EstateIQ-AI', live:null },
  { number:'02', name:'AgriConnect', type:'FULL-STACK PLATFORM', status:'Live application', description:'A location-aware platform connecting farmers with agricultural workers through practical job discovery and matching.', note:'Engineering focus: Haversine distance calculations, radius filtering, pagination and owner-managed listings.', stack:['React','TypeScript','Node.js','MongoDB','Geospatial Search'], github:'https://github.com/vishal-s-sollapure/AgriConnect', live:'https://agri-connect-gamma-kohl.vercel.app/' },
  { number:'03', name:'AdiBot', type:'RAG / GENERATIVE AI', status:'Deployed application', description:'A college knowledge assistant that answers campus questions using retrieved document context and grounded responses.', note:'Engineering focus: document ingestion, vector retrieval, contextual prompting and source-aware answers.', stack:['React','Python','Gemini API','RAG','FAISS'], github:'https://github.com/vishal-s-sollapure/adibot', live:'https://adibot-three.vercel.app/' },
  { number:'04', name:'Voice Notes → Action Items', type:'AI AUTOMATION', status:'Project', description:'Transforms voice recordings and transcripts into structured summaries, tasks and actionable checklists.', note:'Engineering focus: speech-to-text workflow and validated structured output with Pydantic.', stack:['Python','Streamlit','Whisper','Gemini API','Pydantic'], github:'https://github.com/vishal-s-sollapure/Voice-Notes-to-Action-Item', live:null }
];

const groups = [
  { label:'Languages', icon:Code2, items:['Python','JavaScript','TypeScript','SQL','HTML','CSS'] },
  { label:'Frontend', icon:Layers3, items:['React','Vite','Tailwind CSS','Responsive UI','Framer Motion'] },
  { label:'Backend & Data', icon:Database, items:['FastAPI','Node.js fundamentals','REST APIs','MongoDB','PostgreSQL','FAISS'] },
  { label:'AI & Developer Tools', icon:BrainCircuit, items:['Gemini API','RAG','Prompt Engineering','Pydantic','Git & GitHub','Vercel','Render'] }
];

function Heading({ eyebrow, title, accent, note }) {
  return <div className="section-heading"><div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div><div className="heading-row"><h2>{title} <em>{accent}</em></h2><p>{note}</p></div></div>;
}

export default function App() {
  const [copied,setCopied] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(()=>setCopied(false),1800); }
    catch { window.location.href = 'mailto:' + email; }
  };
  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a href="#top" className="brand"><span className="brand-mark">V<span>.</span></span><span className="brand-name">VISHAL S SOLLAPURE<small>ENGINEERING PORTFOLIO</small></span></a>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
        <a href="#projects" onClick={()=>setMenuOpen(false)}>Projects</a><a href="#journey" onClick={()=>setMenuOpen(false)}>Experience</a><a href="#stack" onClick={()=>setMenuOpen(false)}>Stack</a>
        <a className="nav-resume" href={'mailto:' + email + '?subject=Resume%20Request'}>Resume <ArrowUpRight size={14}/></a>
      </nav>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
    </header>
    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <motion.div className="availability" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span className="pulse-dot"/> OPEN TO SOFTWARE ENGINEERING & AI INTERNSHIPS</motion.div>
          <p className="hero-kicker">HELLO, I'M</p>
          <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6}}>Vishal S<br/><span>Sollapure</span><i className="hero-period">.</i></motion.h1>
          <div className="hero-role"><span className="role-bracket">[</span> Full-Stack Developer <b>+</b> AI Systems <span className="role-bracket">]</span></div>
          <p className="hero-description">I build thoughtful web products, retrieval-augmented AI applications and practical automation tools — from interface to backend.</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">Explore projects <ArrowDownRight size={17}/></a>
            <a href={github} target="_blank" rel="noreferrer" className="button button-quiet"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
            <a href={linkedin} target="_blank" rel="noreferrer" className="button button-quiet"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a>
            <button onClick={copyEmail} className="button button-quiet">{copied?<Check size={16}/>:<Copy size={16}/>} {copied?'Email copied':'Copy email'}</button>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/> Bengaluru, India</span><span><GraduationCap size={15}/> B.E. CSE (AI & ML) · 2025–Present</span></div>
        </div>
        <motion.aside className="hero-console" initial={{opacity:0,x:24}} animate={{opacity:1,x:0}} transition={{duration:.65,delay:.15}}>
          <div className="console-top"><div className="window-dots"><i/><i/><i/></div><span>vishal.profile.ts</span><span className="console-live">● LIVE</span></div>
          <div className="console-body">
            <div className="code-line"><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-white">engineer</span> = {'{'}</div>
            <div className="code-line indent"><span className="line-no">02</span><span className="code-muted">name:</span> <span className="code-green">'Vishal Sollapure'</span>,</div>
            <div className="code-line indent"><span className="line-no">03</span><span className="code-muted">focus:</span> <span className="code-green">'Full-Stack + AI'</span>,</div>
            <div className="code-line indent"><span className="line-no">04</span><span className="code-muted">builds:</span> [</div>
            <div className="code-line indent2"><span className="line-no">05</span><span className="code-green">'Web applications'</span>,</div>
            <div className="code-line indent2"><span className="line-no">06</span><span className="code-green">'RAG systems'</span>,</div>
            <div className="code-line indent2"><span className="line-no">07</span><span className="code-green">'AI automation'</span></div>
            <div className="code-line indent"><span className="line-no">08</span>],</div>
            <div className="code-line indent"><span className="line-no">09</span><span className="code-muted">mindset:</span> <span className="code-green">'Learn. Build. Iterate.'</span></div>
            <div className="code-line"><span className="line-no">10</span>{'}'}<span className="code-cursor">▍</span></div>
          </div>
          <div className="console-footer"><span><i className="tiny-green"/> Available for opportunities</span><span>IN · 2026</span></div>
        </motion.aside>
        <div className="hero-bottom-label"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
      </section>
      <section id="projects" className="section-wrap content-section">
        <Heading eyebrow="01 / SELECTED WORK" title="Things I've" accent="built." note="A selection of products and experiments where I turn real problems into working software."/>
        <div className="project-grid">{projects.map((p,i)=><motion.article key={p.number} className="project-card" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,delay:i*.07}}>
          <div className="project-topline"><span className="project-number">{p.number} / 04</span><span className={p.status.includes('application')?'project-status status-live':'project-status'}><i/>{p.status}</span></div>
          <div className="project-symbol">{['⌂','✳','✺','↗'][i]}</div><p className="project-type">{p.type}</p><h3>{p.name}</h3><p className="project-description">{p.description}</p>
          <div className="challenge-note"><span>ENGINEERING NOTE</span><p>{p.note}</p></div>
          <div className="tech-pills">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
          <div className="project-links">{p.live&&<a href={p.live} target="_blank" rel="noreferrer">Live app <ExternalLink size={14}/></a>}{p.github&&<a href={p.github} target="_blank" rel="noreferrer">Source code <Github size={14}/></a>}{!p.live&&!p.github&&<span className="project-private">Case study details coming soon</span>}</div>
        </motion.article>)}</div>
      </section>
      <section id="stack" className="section-wrap content-section stack-section">
        <Heading eyebrow="02 / ENGINEERING TOOLKIT" title="My technical" accent="stack." note="Tools I use to design, build, connect and ship software."/>
        <div className="stack-grid">{groups.map((g,i)=>{const Icon=g.icon;return <motion.div key={g.label} className="stack-card" initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}><div className="stack-title"><span className="stack-icon"><Icon size={18}/></span><h3>{g.label}</h3></div><div className="stack-items">{g.items.map(item=><span key={item}>{item}</span>)}</div></motion.div>})}</div>
      </section>
      <section id="journey" className="section-wrap content-section journey-section">
        <Heading eyebrow="03 / JOURNEY" title="Learning by" accent="building." note="My path combines academic foundations, hands-on projects and collaborative build challenges."/>
        <div className="journey-list">
          <div className="journey-item"><div className="journey-date">2025 — PRESENT</div><div className="journey-marker"><GraduationCap size={17}/></div><div className="journey-content"><span className="journey-tag">EDUCATION</span><h3>B.E. Computer Science & Engineering (AI & ML)</h3><p>Aditya College of Engineering and Technology · Bengaluru</p><small>Building foundations in programming, data structures, databases, operating systems and artificial intelligence.</small></div></div>
          <div className="journey-item"><div className="journey-date">2026</div><div className="journey-marker"><BriefcaseBusiness size={17}/></div><div className="journey-content"><span className="journey-tag">HACKATHON BUILD</span><h3>ReSource AI · Circular Economy Marketplace</h3><p>HACKWARTS 2026 · Sustainability & Development</p><small>Designed an AI-enabled concept connecting agricultural by-products with businesses that can reuse them.</small></div></div>
          <div className="journey-item"><div className="journey-date">2026</div><div className="journey-marker"><Sparkles size={17}/></div><div className="journey-content"><span className="journey-tag">PROJECT & LEARNING TRACK</span><h3>GenAI, RAG & Full-Stack Development</h3><p>NxtWave · Hands-on learning and project development</p><small>Practised document retrieval, LLM application workflows, web development and structured output validation.</small></div></div>
        </div>
      </section>
      <section className="contact-band section-wrap"><div><div className="eyebrow"><span className="eyebrow-line"/>04 / GET IN TOUCH</div><h2>Have a problem<br/>worth <em>building?</em></h2><p>I'm open to internship opportunities, collaborations and interesting engineering conversations.</p></div><a className="button button-primary contact-button" href={'mailto:'+email+'?subject=Let%27s%20connect'}>Let's talk <ArrowUpRight size={17}/></a></section>
    </main>
    <footer className="footer section-wrap"><a href="#top" className="footer-brand">VISHAL<span>.</span></a><span>Designed & built with curiosity · Bengaluru, India</span><div className="footer-links"><a href={github} target="_blank" rel="noreferrer">GitHub</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={'mailto:'+email}>Email</a></div><span className="copyright">© {new Date().getFullYear()} Vishal S Sollapure</span></footer>
    {copied&&<div className="toast"><Check size={15}/> Email address copied</div>}
  </div>;
}
