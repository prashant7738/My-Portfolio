const gh = (name) => `https://github.com/prashant7738/${name}`;

export const categories = ['All', 'AI & Agents', 'Full-Stack', 'Data & Scraping', 'Learning & Games'];

export const projects = [
  // ---------- Featured ----------
  {
    title: 'Contextra AI',
    category: 'AI & Agents',
    featured: true,
    summary:
      'RAG-based document intelligence platform. Upload PDFs, chat with them using vector search, generate 80/20 Pareto summaries and smart flashcards, all grounded in your own files.',
    highlights: ['PDF chat with citations', 'Vector semantic search', 'Pareto 80/20 summaries', 'Flashcard generation'],
    tags: ['Python', 'FastAPI', 'RAG', 'pgvector', 'PostgreSQL', 'Astro', 'React', 'TypeScript'],
    github: gh('Contextra-AI'),
    live: 'https://contextra-ai.vercel.app/',
  },
  {
    title: 'AnalyzeAI: Multi-Agent Data Analyst',
    category: 'AI & Agents',
    featured: true,
    summary:
      'Built with a 4-person team under faculty supervision. A six-stage LangGraph workflow turns messy CSV, Excel, JSON, JSONL and Parquet files into cleaned data, quality scores, charts, recommendations, HTML/PDF reports and dataset chat.',
    highlights: ['6-stage LangGraph workflow', '205-test regression suite', 'Grounded HTML/PDF reports', 'Deterministic stats + bounded LLM'],
    tags: ['Python', 'FastAPI', 'React', 'LangGraph', 'Groq', 'Gemini', 'Pandas', 'SciPy', 'ECharts'],
    github: gh('multiagent-analyst'),
    live: 'https://multiagent-analyst.vercel.app/',
  },
  {
    title: 'The Automaton Boardroom',
    category: 'AI & Agents',
    featured: true,
    summary:
      'Autonomous multi-agent software micro-agency. Turns app ideas into technical specs, generates code, runs it in isolated E2B sandboxes, tests it and self-corrects failures before human review.',
    highlights: ['Spec-to-code workflow', 'E2B sandbox execution', 'Self-correcting test loop', 'Groq / Gemini fallback'],
    tags: ['Python', 'LangGraph', 'LangSmith', 'E2B', 'Streamlit', 'Gemini', 'Groq'],
    github: gh('The-Automaton-Boardroom'),
    live: '',
  },
  {
    title: 'LendLoop',
    category: 'Full-Stack',
    featured: true,
    summary: 'Neighborhood tool-lending platform where people share tools with those nearby, with automation workflows behind it.',
    highlights: ['Auth with Clerk', 'Realtime backend on Convex', 'n8n automations'],
    tags: ['Next.js', 'TypeScript', 'Clerk', 'Convex', 'n8n'],
    github: gh('LendLoop'),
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
  },
  {
    title: 'Nepali Voice AI',
    category: 'AI & Agents',
    featured: true,
    summary: 'Nepali-language voice AI integrated with Speko, bringing conversational voice interaction to Nepali speakers.',
    highlights: ['Nepali speech interaction', 'Speko integration', 'Deployed on Vercel'],
    tags: ['TypeScript', 'Voice AI', 'Speko', 'Vercel'],
    github: gh('nepali-voice-ai'),
    live: 'https://nepali-voice-ai.vercel.app',
  },

  // ---------- AI & Agents ----------
  {
    title: 'Job Hunt Automation',
    category: 'AI & Agents',
    summary: 'Automates the job hunt using AI agents.',
    tags: ['Python', 'AI Agents'],
    github: gh('Job_Hunt'),
  },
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
  {
    title: 'Messenger Automation AI',
    category: 'AI & Agents',
    summary: 'AI that automates messaging for Facebook Messenger business pages.',
    tags: ['Python', 'LLM', 'Automation'],
    github: gh('messenger_automation_ai'),
  },
  {
    title: 'Nepali Doc App',
    category: 'AI & Agents',
    summary: 'Python app for working with Nepali documents.',
    tags: ['Python'],
    github: gh('Nepali_Doc_App'),
  },
  {
    title: 'PDF Mind with LangChain',
    category: 'AI & Agents',
    summary: 'Where I learned LangChain, building PDF question answering.',
    tags: ['Python', 'LangChain'],
    github: gh('PDF_MIND_using-LangChain'),
  },

  // ---------- Full-Stack ----------
  {
    title: 'E-commerce Backend',
    category: 'Full-Stack',
    summary: 'Complete backend logic of a full-fledged e-commerce website, with a separate frontend repository.',
    tags: ['Python', 'Django', 'REST API'],
    github: gh('ecommerce_website'),
  },
  {
    title: 'HealthSaathi',
    category: 'Full-Stack',
    summary: 'Built at a hackathon at Embark College.',
    tags: ['JavaScript', 'Hackathon'],
    github: gh('HealthSaathi'),
  },
  {
    title: 'Khoj Nepal Explore',
    category: 'Full-Stack',
    summary: 'Web app for exploring places in Nepal.',
    tags: ['TypeScript', 'React'],
    github: gh('khoj-nepal-explore'),
  },
  {
    title: 'Todo App (React)',
    category: 'Full-Stack',
    summary: 'Todo application deployed on Vercel.',
    tags: ['JavaScript', 'React', 'Vercel'],
    github: gh('todo-project'),
    live: 'https://todo-project-self-nine.vercel.app',
  },
  {
    title: 'Todo with Django',
    category: 'Full-Stack',
    summary: 'Todo application built with Django.',
    tags: ['Python', 'Django'],
    github: gh('TodoUsiingDjango'),
  },
  {
    title: 'DRF Project',
    category: 'Full-Stack',
    summary: 'Where I learned Django REST Framework.',
    tags: ['Python', 'Django REST Framework'],
    github: gh('drf_project'),
  },
  {
    title: 'Follower API',
    category: 'Full-Stack',
    summary: 'A small API project.',
    tags: ['Python', 'API'],
    github: gh('followerapi'),
  },
  {
    title: 'This Portfolio',
    category: 'Full-Stack',
    summary: 'This site: React, Tailwind CSS and static site generation with vite-react-ssg.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    github: gh('My-Portfolio'),
    live: 'https://www.prashantkafle33.com.np/',
  },
  {
    title: 'WordPress Business Site',
    category: 'Full-Stack',
    summary: 'Custom WordPress site for a niche business with SEO and a focus on PageSpeed.',
    tags: ['WordPress', 'Elementor', 'SEO'],
    github: '',
    live: 'https://footballbootszone.great-site.net',
  },

  // ---------- Data & Scraping ----------
  {
    title: 'Google Maps Review Scraper',
    category: 'Data & Scraping',
    summary: 'Playwright scraper that collects Google Maps reviews for a fake review detection dataset.',
    tags: ['Python', 'Playwright'],
    github: gh('GoogleMap-Review-Scrapper'),
  },
  {
    title: 'Daraz Review Scraper',
    category: 'Data & Scraping',
    summary: 'Playwright scraper for Daraz reviews used in the Fake Review Detection project.',
    tags: ['Python', 'Playwright'],
    github: gh('Daraz-Review-Scrapping'),
  },
  {
    title: 'Ekantipur News Scraper',
    category: 'Data & Scraping',
    summary: 'Scrapes news data from the Ekantipur website using Playwright.',
    tags: ['Python', 'Playwright'],
    github: gh('News_Scraping'),
  },
  {
    title: 'Fake Review Dataset',
    category: 'Data & Scraping',
    summary: 'Dataset collection and notebooks for fake review detection.',
    tags: ['Jupyter', 'Python', 'Dataset'],
    github: gh('FakeReviewDataset'),
  },

  // ---------- Learning & Games ----------
  {
    title: 'The Chess',
    category: 'Learning & Games',
    summary: 'Chess game built with Pygame as the 3rd semester computer graphics final project.',
    tags: ['Python', 'Pygame'],
    github: gh('The-Chess'),
  },
  {
    title: 'Dhumbal Card Game',
    category: 'Learning & Games',
    summary: '2nd semester C++ project built while learning OOP.',
    tags: ['C++', 'OOP'],
    github: gh('Dhumbal_Card_Game'),
  },
  {
    title: 'Interactive Quiz',
    category: 'Learning & Games',
    summary: 'Interactive quiz application.',
    tags: ['Python'],
    github: gh('interactive-quiz'),
  },
  {
    title: 'Python 100 Days',
    category: 'Learning & Games',
    summary: '100 Days of Code bootcamp: from basic logic to automation scripts and data projects.',
    tags: ['Python', 'Tkinter', 'Pandas'],
    github: gh('100days_python'),
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
