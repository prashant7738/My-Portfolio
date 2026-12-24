const gh = (name) => `https://github.com/prashant7738/${name}`
import contextraImage from '../assets/projects/contextra-ai.webp'
import analyzeImage from '../assets/projects/analyzeai.webp'
import liveBiddingImage from '../assets/projects/live-bidding.webp'
import nepaliVoiceImage from '../assets/projects/nepali-voice-ai.webp'
import parleyImage from '../assets/projects/parley-ai.webp'

export const categories = ['All', 'AI & Agents', 'Full-Stack', 'Data & Scraping']

export const projects = [
  // ---------- Featured ----------
  {
    title: 'Contextra AI',
    category: 'AI & Agents',
    featured: true,
    summary:
      'RAG-based document intelligence platform. Upload PDFs, chat with them using vector search, generate 80/20 Pareto summaries and smart flashcards, all grounded in your own files.',
    highlights: [
      'PDF chat with citations',
      'Vector semantic search',
      'Pareto 80/20 summaries',
      'Flashcard generation',
    ],
    tags: ['Python', 'FastAPI', 'RAG', 'pgvector', 'PostgreSQL', 'Astro', 'React', 'TypeScript'],
    github: gh('Contextra-AI'),
    live: 'https://contextra-ai.vercel.app/',
    image: contextraImage,
  },
  {
    title: 'AnalyzeAI: Multi-Agent Data Analyst',
    category: 'AI & Agents',
    featured: true,
    summary:
      'Built with a 4-person team under faculty supervision. A six-stage LangGraph workflow turns messy CSV, Excel, JSON, JSONL and Parquet files into cleaned data, quality scores, charts, recommendations, HTML/PDF reports and dataset chat.',
    highlights: [
      '6-stage LangGraph workflow',
      '205-test regression suite',
      'Grounded HTML/PDF reports',
      'Deterministic stats + bounded LLM',
    ],
    tags: ['Python', 'FastAPI', 'React', 'LangGraph', 'Groq', 'Gemini', 'Pandas', 'SciPy', 'ECharts'],
    github: gh('multiagent-analyst'),
    live: 'https://multiagent-analyst.vercel.app/',
    image: analyzeImage,
  },
  {
    title: 'Parley AI',
    category: 'AI & Agents',
    featured: true,
    summary:
      'One AI inbox for every chat app. The AI answers customers on Messenger and website chat using the business’s own products, prices and FAQs, with a human always one click away.',
    highlights: [
      'AI replies on Messenger + website chat',
      'One-click human takeover',
      'Lead and order capture',
      'Shared team inbox',
    ],
    tags: ['Python', 'LLM', 'Messenger', 'Automation'],
    github: gh('messenger_automation_ai'),
    live: 'https://parley-inbox.vercel.app/',
    image: parleyImage,
  },
  {
    title: 'The Automaton Boardroom',
    category: 'AI & Agents',
    featured: true,
    summary:
      'Autonomous multi-agent software micro-agency. Turns app ideas into technical specs, generates code, runs it in isolated E2B sandboxes, tests it and self-corrects failures before human review.',
    highlights: [
      'Spec-to-code workflow',
      'E2B sandbox execution',
      'Self-correcting test loop',
      'Groq / Gemini fallback',
    ],
    tags: ['Python', 'LangGraph', 'LangSmith', 'E2B', 'Streamlit', 'Gemini', 'Groq'],
    github: gh('The-Automaton-Boardroom'),
    live: '',
  },
  {
    title: 'Live Bidding NP',
    category: 'Full-Stack',
    featured: true,
    summary:
      'Real-time auction platform with live WebSocket bidding, role-aware admin controls and a SQL-first data layer. JWT authentication with HttpOnly cookies.',
    highlights: ['Real-time WebSockets', 'SQLAlchemy Core', 'Role-based auth', 'Live auction updates'],
    tags: ['React', 'Django Channels', 'SQLAlchemy', 'PostgreSQL', 'WebSockets', 'Vite'],
    github: gh('ProjectBiddingDBMS'),
    live: 'https://project-bidding-dbms.vercel.app',
    image: liveBiddingImage,
  },
  {
    title: 'Nepali Voice AI',
    category: 'AI & Agents',
    featured: true,
    summary:
      'Nepali-language voice AI integrated with Speko, bringing conversational voice interaction to Nepali speakers.',
    highlights: ['Nepali speech interaction', 'Speko integration', 'Deployed on Vercel'],
    tags: ['TypeScript', 'Voice AI', 'Speko', 'Vercel'],
    github: gh('nepali-voice-ai'),
    live: 'https://nepali-voice-ai.vercel.app',
    image: nepaliVoiceImage,
  },

  // ---------- AI & Agents ----------
  {
    title: 'Agent Eval Pipeline',
    category: 'AI & Agents',
    summary:
      'Evaluation pipeline for a research paper comparing ROUGE-L, Bradley-Terry/Elo, SelfCheckGPT and Cohen’s Kappa for assessing LLM outputs.',
    tags: ['Python', 'LLM Evaluation', 'Research'],
    github: gh('Agent_Eval_Pipeline'),
  },
  {
    title: 'Bilingual Fake Review Detection with XAI',
    category: 'AI & Agents',
    summary:
      'Bilingual fake-review detection across English, Romanized Nepali and code-mixed text, with explainable AI justifications for each prediction.',
    tags: ['Python', 'NLP', 'Transformers', 'Explainable AI'],
    github: gh('Bilingual-Fake-Review-Detection-model-with-XAI'),
  },

  // ---------- Full-Stack ----------
  {
    title: 'HealthSaathi',
    category: 'Full-Stack',
    summary: 'Built at a hackathon at Embark College.',
    tags: ['JavaScript', 'Hackathon'],
    github: gh('HealthSaathi'),
  },

  // ---------- Data & Scraping ----------
  {
    title: 'Google Maps Review Scraper',
    category: 'Data & Scraping',
    summary: 'Playwright scraper that collects Google Maps reviews for a fake review detection dataset.',
    tags: ['Python', 'Playwright'],
    github: gh('GoogleMap-Review-Scrapper'),
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
