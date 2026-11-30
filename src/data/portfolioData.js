export const personalInfo = {
  name: "Vishal S Sollapure",
  shortName: "Vishal Sollapure",
  monogram: "VS.",
  title: "Full-Stack Developer & AI Systems",
  location: "Bengaluru, Karnataka, India",
  availability: "OPEN TO SOFTWARE ENGINEERING & AI INTERNSHIPS",
  heroHeadline: "Hi, I'm Vishal Sollapure.",
  heroDescription:
    "I build modern web applications, RAG-powered AI systems, and intelligent automation tools that solve practical problems.",
  summary:
    "I build practical full-stack applications, retrieval-augmented AI systems, and intelligent automation tools. I enjoy transforming real-world problems into useful software through modern web technologies and applied AI.",
  email: "vishalssollapure@gmail.com",
  resumeUrl: null, // Set to '/resume.pdf' once resume PDF is placed in /public
  socials: {
    github: "https://github.com/vishal-s-sollapure",
    linkedin: "https://linkedin.com/in/vishal-s-sollapure-0bb4b2384",
    email: "mailto:vishalssollapure@gmail.com",
  },
  targetDomain: "https://vishalsollapure.com",
};

export const editorSnippets = [
  {
    id: "profile",
    filename: "profile.ts",
    language: "TypeScript",
    command: "npx tsx profile.ts",
    output: "status: open_to_internships | focus: full-stack + rag_systems | loc: bengaluru",
    lines: [
      { tokens: [{ type: "kw", text: "export const " }, { type: "var", text: "developer" }, { type: "op", text: " = {" }] },
      { tokens: [{ type: "prop", text: "  name" }, { type: "op", text: ": " }, { type: "str", text: '"Vishal S Sollapure"' }, { type: "op", text: "," }] },
      { tokens: [{ type: "prop", text: "  focus" }, { type: "op", text: ": " }, { type: "str", text: '"Full-Stack Developer & AI Systems"' }, { type: "op", text: "," }] },
      { tokens: [{ type: "prop", text: "  location" }, { type: "op", text: ": " }, { type: "str", text: '"Bengaluru, Karnataka, India"' }, { type: "op", text: "," }] },
      { tokens: [{ type: "prop", text: "  degree" }, { type: "op", text: ": " }, { type: "str", text: '"B.E. CSE (AI & ML), 2025–2028"' }, { type: "op", text: "," }] },
      { tokens: [{ type: "prop", text: "  seeking" }, { type: "op", text: ": [" }, { type: "str", text: '"SWE Intern"' }, { type: "op", text: ", " }, { type: "str", text: '"AI/ML Intern"' }, { type: "op", text: ", " }, { type: "str", text: '"Full-Stack"' }, { type: "op", text: "]," }] },
      { tokens: [{ type: "prop", text: "  ships" }, { type: "op", text: ": [" }, { type: "str", text: '"AgriConnect"' }, { type: "op", text: ", " }, { type: "str", text: '"AdiBot RAG"' }, { type: "op", text: ", " }, { type: "str", text: '"EstateIQ AI"' }, { type: "op", text: "]" }] },
      { tokens: [{ type: "op", text: "};" }] },
    ],
  },
  {
    id: "rag",
    filename: "rag_pipeline.py",
    language: "Python",
    command: "python -m adibot.retrieve --query 'exam schedule'",
    output: "retrieved: 4 chunks (cosine_sim) -> synthesized grounded response via Gemini API",
    lines: [
      { tokens: [{ type: "kw", text: "def " }, { type: "fn", text: "answer_campus_query" }, { type: "op", text: "(" }, { type: "var", text: "query" }, { type: "op", text: ": " }, { type: "type", text: "str" }, { type: "op", text: ", " }, { type: "var", text: "lang" }, { type: "op", text: ": " }, { type: "type", text: "str" }, { type: "op", text: "):" }] },
      { tokens: [{ type: "comment", text: "    # Vector retrieval over ingested college PDFs" }] },
      { tokens: [{ type: "var", text: "    docs" }, { type: "op", text: " = " }, { type: "var", text: "vector_store" }, { type: "op", text: "." }, { type: "fn", text: "similarity_search" }, { type: "op", text: "(" }, { type: "var", text: "query" }, { type: "op", text: ", " }, { type: "prop", text: "k" }, { type: "op", text: "=" }, { type: "num", text: "4" }, { type: "op", text: ")" }] },
      { tokens: [{ type: "var", text: "    context" }, { type: "op", text: " = " }, { type: "str", text: '"\\n"' }, { type: "op", text: "." }, { type: "fn", text: "join" }, { type: "op", text: "(d.page_content " }, { type: "kw", text: "for " }, { type: "var", text: "d " }, { type: "kw", text: "in " }, { type: "var", text: "docs" }, { type: "op", text: ")" }] },
      { tokens: [{ type: "kw", text: "    return " }, { type: "var", text: "gemini" }, { type: "op", text: "." }, { type: "fn", text: "generate" }, { type: "op", text: "(" }] },
      { tokens: [{ type: "prop", text: "        context" }, { type: "op", text: "=" }, { type: "var", text: "context" }, { type: "op", text: ", " }, { type: "prop", text: "question" }, { type: "op", text: "=" }, { type: "var", text: "query" }, { type: "op", text: ", " }, { type: "prop", text: "language" }, { type: "op", text: "=" }, { type: "var", text: "lang" }] },
      { tokens: [{ type: "op", text: "    )" }] },
    ],
  },
  {
    id: "geo",
    filename: "haversine.js",
    language: "JavaScript",
    command: "node scripts/matchWorkers.js --radius-km 15",
    output: "filtered listings within 15km radius -> paginated page=1, limit=12",
    lines: [
      { tokens: [{ type: "kw", text: "export function " }, { type: "fn", text: "distanceKm" }, { type: "op", text: "(" }, { type: "var", text: "a" }, { type: "op", text: ", " }, { type: "var", text: "b" }, { type: "op", text: ") {" }] },
      { tokens: [{ type: "kw", text: "  const " }, { type: "var", text: "R" }, { type: "op", text: " = " }, { type: "num", text: "6371" }, { type: "op", text: ";" }] },
      { tokens: [{ type: "kw", text: "  const " }, { type: "var", text: "dLat" }, { type: "op", text: " = " }, { type: "fn", text: "toRad" }, { type: "op", text: "(b.lat - a.lat);" }] },
      { tokens: [{ type: "kw", text: "  const " }, { type: "var", text: "dLon" }, { type: "op", text: " = " }, { type: "fn", text: "toRad" }, { type: "op", text: "(b.lng - a.lng);" }] },
      { tokens: [{ type: "kw", text: "  const " }, { type: "var", text: "h" }, { type: "op", text: " = " }, { type: "fn", text: "hav" }, { type: "op", text: "(dLat) + " }, { type: "fn", text: "cosRad" }, { type: "op", text: "(a.lat, b.lat) * " }, { type: "fn", text: "hav" }, { type: "op", text: "(dLon);" }] },
      { tokens: [{ type: "kw", text: "  return " }, { type: "num", text: "2" }, { type: "op", text: " * R * " }, { type: "var", text: "Math" }, { type: "op", text: "." }, { type: "fn", text: "asin" }, { type: "op", text: "(" }, { type: "var", text: "Math" }, { type: "op", text: "." }, { type: "fn", text: "sqrt" }, { type: "op", text: "(h));" }] },
      { tokens: [{ type: "op", text: "}" }] },
    ],
  },
];

export const featuredProjects = [
  {
    id: "estateiq-ai",
    title: "EstateIQ AI",
    category: "AI / Machine Learning / Data Engineering",
    status: "In Development",
    problem:
      "Property pricing across Bengaluru micro-markets varies sharply, making consistent valuation estimates difficult without structured input checks.",
    solution:
      "A Bengaluru-focused real-estate valuation engine designed to generate data-driven property valuation insights.",
    architectureNote:
      "Packaged as a Python valuation engine enforcing deterministic inference, structured input validation, and clean-environment verification.",
    highlights: [
      "Deterministic inference",
      "Structured input validation",
      "Python-based valuation engine",
      "Distributable package & clean-environment validation",
    ],
    techStack: ["Python", "Data Engineering", "Input Validation", "Python Packaging"],
    githubUrl: "https://github.com/vishal-s-sollapure/EstateIQ-AI",
    liveUrl: null,
    backendUrl: null,
  },
  {
    id: "agriconnect",
    title: "AgriConnect",
    category: "Full-Stack Development",
    status: "Live",
    problem:
      "Farmers and agricultural workers lack a direct, location-aware way to discover and coordinate nearby seasonal work.",
    solution:
      "A location-aware agricultural platform connecting farmers with available agricultural workers.",
    architectureNote:
      "Separated React frontend and Render-hosted backend supporting Haversine distance calculations, radius-based filtering, pagination, listing management, and a multilingual interface.",
    highlights: [
      "Location-based matching & Haversine calculations",
      "Radius-based filtering & pagination",
      "Listing management workflows",
      "Multilingual interface",
    ],
    techStack: ["React", "Node.js", "REST APIs", "Haversine Geo-Filtering", "Vercel", "Render"],
    githubUrl: "https://github.com/vishal-s-sollapure/AgriConnect",
    liveUrl: "https://agri-connect-gamma-kohl.vercel.app/",
    backendUrl: "https://agriconnect-jc13.onrender.com",
  },
  {
    id: "adibot",
    title: "AdiBot – AI College Assistant",
    category: "Generative AI / RAG",
    status: "Live",
    problem:
      "Students and faculty lose time searching across scattered college PDFs and circulars for routine academic information.",
    solution:
      "An AI-powered college assistant that answers student questions using retrieved information from college documents.",
    architectureNote:
      "PDF document ingestion feeds vector-based retrieval and the Gemini API to generate grounded, context-aware, multilingual answers.",
    highlights: [
      "Retrieval-Augmented Generation (RAG)",
      "PDF document ingestion & vector retrieval",
      "Gemini API integration",
      "Context-aware, multilingual Q&A",
    ],
    techStack: ["React", "Python", "Gemini API", "RAG", "Vector Retrieval", "Vercel"],
    githubUrl: "https://github.com/vishal-s-sollapure/AdiBot",
    liveUrl: "https://adibot-three.vercel.app/",
    backendUrl: null,
  },
  {
    id: "voice-notes-action-items",
    title: "Voice Notes to Action Items",
    category: "AI Automation",
    status: "Prototype",
    problem:
      "Unstructured voice recordings and transcripts capture ideas fast but require manual work to turn into clear summaries and tasks.",
    solution:
      "An application that converts voice recordings and transcripts into structured summaries and actionable tasks.",
    architectureNote:
      "Combines Whisper speech-to-text transcription with Pydantic structured output validation inside an interactive Streamlit interface.",
    highlights: [
      "Speech-to-text processing with Whisper",
      "Structured output validation via Pydantic",
      "Summary & action-item extraction",
      "Streamlit interface",
    ],
    techStack: ["Python", "Whisper", "Pydantic", "Streamlit", "Gemini API"],
    githubUrl: "https://github.com/vishal-s-sollapure/Voice-Notes-to-Action-Item",
    liveUrl: null,
    backendUrl: null,
  },
];

export const skillGroups = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & markup languages",
    items: [
      { name: "Python" },
      { name: "JavaScript" },
      { name: "TypeScript", note: "Familiar" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "SQL" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Component architecture & responsive UI",
    items: [
      { name: "React" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    subtitle: "APIs, server logic, and data storage",
    items: [
      { name: "FastAPI", note: "Applied" },
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "MongoDB" },
      { name: "PostgreSQL", note: "Familiar" },
    ],
  },
  {
    id: "ai-genai",
    title: "AI & Generative AI",
    subtitle: "Retrieval pipelines, speech & structured outputs",
    items: [
      { name: "Gemini API" },
      { name: "Retrieval-Augmented Generation (RAG)" },
      { name: "Prompt Engineering" },
      { name: "FAISS" },
      { name: "Whisper" },
      { name: "Pydantic" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools & Deployment",
    subtitle: "Version control, tooling & cloud hosting",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Vercel" },
      { name: "Render" },
    ],
  },
];

export const educationEntries = [
  {
    id: "edu-acet",
    degree: "B.E. Computer Science and Engineering (AI & ML)",
    institution: "Aditya College of Engineering and Technology",
    period: "2025–2028 (Expected)",
    location: "Bengaluru, Karnataka, India",
    details:
      "Undergraduate engineering coursework focused on Artificial Intelligence, Machine Learning, Data Structures, Database Management, and Software Engineering.",
  },
];

export const learningEntries = [
  {
    id: "learn-nxtwave",
    program: "NxtWave",
    role: "GenAI Learning & Hands-On Project Development",
    period: "2025–Present",
    category: "Learning & Development",
    details:
      "Structured full-stack and Generative AI learning track centered on practical web application development, API integration, and applied AI builds.",
  },
];

export const hackathonAndBuildHighlights = [
  {
    id: "hack-hackwarts",
    title: "HACKWARTS 2026 — ReSource AI",
    category: "Hackathon",
    period: "2026",
    summary:
      "Designed and pitched ReSource AI, a circular economy marketplace concept focused on resource reuse and matching.",
    tags: ["Hackathon", "Circular Economy", "AI Concept"],
  },
  {
    id: "hack-ideaforge",
    title: "NxtWave IDEA//FORGE — SchemeSathi AI / ScholarReady",
    category: "Hackathon",
    period: "2026",
    summary:
      "Built and presented SchemeSathi AI / ScholarReady for discovering eligible student scholarships and public schemes.",
    tags: ["Hackathon", "NxtWave", "Applied AI"],
  },
  {
    id: "build-agriconnect",
    title: "AgriConnect",
    category: "Full-Stack Build",
    period: "2026",
    summary:
      "Built and deployed a location-aware agricultural labour matching platform with Haversine distance filtering and multilingual support.",
    tags: ["React", "Node.js", "Vercel + Render"],
  },
  {
    id: "build-estateiq",
    title: "EstateIQ AI",
    category: "Data & AI Build",
    period: "2026",
    summary:
      "Engineered a Bengaluru-focused property valuation engine with deterministic inference, structured input validation, and clean-environment packaging.",
    tags: ["Python", "Valuation Engine", "Packaging"],
  },
];

export const achievementsAndCertifications = [
  {
    id: "ach-hackwarts",
    type: "Hackathon",
    title: "HACKWARTS 2026 Participant",
    subtitle: "ReSource AI — Circular Economy Marketplace Concept",
    period: "2026",
    description:
      "Collaborated on problem framing and system architecture for ReSource AI during HACKWARTS 2026.",
    isPlaceholder: false,
  },
  {
    id: "ach-ideaforge",
    type: "Hackathon",
    title: "NxtWave IDEA//FORGE Participant",
    subtitle: "SchemeSathi AI / ScholarReady",
    period: "2026",
    description:
      "Developed SchemeSathi AI / ScholarReady to simplify discovery of student scholarship and welfare pathways.",
    isPlaceholder: false,
  },
  {
    id: "ach-deployments",
    type: "Technical Milestone",
    title: "End-to-End Deployed Web & AI Systems",
    subtitle: "AdiBot (Vercel) & AgriConnect (Vercel + Render)",
    period: "2026",
    description:
      "Shipped live full-stack and RAG-powered applications with separate frontend/backend hosting and multilingual UI support.",
    isPlaceholder: false,
  },
  {
    id: "cert-placeholder",
    type: "Verified Certifications",
    title: "[Add Verified Certificate Title]",
    subtitle: "[Issuing Organization — e.g., NxtWave / Cloud / AI Credential]",
    period: "[Date]",
    description:
      "Placeholder reserved for verified certification details and credential verification links to be added once confirmed.",
    isPlaceholder: true,
  },
];

export const chatbotPresets = [
  "What projects has Vishal built?",
  "Tell me about AdiBot & RAG",
  "What is Vishal's tech stack?",
  "Education & hackathons",
  "How can I contact Vishal?",
];

export function queryChatbotResponse(userPrompt) {
  const query = userPrompt.toLowerCase();

  if (query.includes("skill") || query.includes("stack") || query.includes("tech")) {
    return "Vishal works across:\n• Languages: Python, JavaScript, TypeScript, HTML, CSS, SQL\n• Frontend: React, Vite, Tailwind CSS\n• Backend & DB: FastAPI, Node.js, REST APIs, MongoDB, PostgreSQL\n• AI/GenAI: Gemini API, RAG, Prompt Engineering, FAISS, Whisper, Pydantic\n• Tools: Git, GitHub, VS Code, Vercel, Render";
  }

  if (query.includes("adibot") || query.includes("rag") || query.includes("college assistant")) {
    return "AdiBot is a live RAG-powered AI College Assistant (adibot-three.vercel.app). It ingests college PDF documents, performs vector-based retrieval, and uses the Gemini API for context-aware, multilingual Q&A.";
  }

  if (query.includes("agriconnect") || query.includes("agri")) {
    return "AgriConnect is a live full-stack platform connecting farmers with agricultural workers (agri-connect-gamma-kohl.vercel.app), featuring Haversine distance calculations, radius filtering, pagination, listing management, and a multilingual interface.";
  }

  if (query.includes("estateiq") || query.includes("valuation")) {
    return "EstateIQ AI (in development) is a Bengaluru-focused Python property valuation engine built with deterministic inference, structured input validation, and clean-environment package verification.";
  }

  if (query.includes("voice") || query.includes("whisper") || query.includes("action")) {
    return "Voice Notes to Action Items converts voice recordings and transcripts into structured summaries and actionable tasks using Whisper, Pydantic structured validation, and a Streamlit interface.";
  }

  if (query.includes("project") || query.includes("build") || query.includes("portfolio")) {
    return "Vishal's 4 featured projects:\n1. EstateIQ AI — Bengaluru property valuation engine (in development)\n2. AgriConnect — Location-aware agricultural matching platform (live on Vercel + Render)\n3. AdiBot — RAG-powered AI college assistant (live on Vercel)\n4. Voice Notes to Action Items — Whisper + Pydantic + Streamlit automation tool";
  }

  if (query.includes("education") || query.includes("college") || query.includes("degree") || query.includes("hackathon")) {
    return "Vishal is pursuing a B.E. in Computer Science and Engineering (AI & ML) at Aditya College of Engineering and Technology (2025–2028 Expected), alongside GenAI learning at NxtWave. Hackathon builds include ReSource AI (HACKWARTS 2026) and SchemeSathi AI / ScholarReady (NxtWave IDEA//FORGE).";
  }

  if (query.includes("contact") || query.includes("email") || query.includes("reach") || query.includes("hire") || query.includes("intern")) {
    return "Vishal is open to Software Engineering, AI/ML, Generative AI, and Full-Stack Developer internships in Bengaluru or remote.\n• Email: vishalssollapure@gmail.com\n• GitHub: github.com/vishal-s-sollapure\n• LinkedIn: linkedin.com/in/vishal-s-sollapure-0bb4b2384";
  }

  return "Vishal S Sollapure is a Full-Stack Developer & AI Systems builder based in Bengaluru, India. Ask about his 4 featured projects (EstateIQ AI, AgriConnect, AdiBot, Voice Notes), tech stack, education, or internship availability.";
}
