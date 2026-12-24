import { createElement } from 'react'
import { Brain, Code2, Cpu, Database, Layers, Wrench } from 'lucide-react'
import { Reveal, SpotlightCard } from './ui'

const groups = [
  {
    title: 'Gen AI & LLMs',
    icon: Brain,
    skills: [
      'LangChain',
      'LangGraph',
      'RAG pipelines',
      'Prompt engineering',
      'Agentic workflows',
      'Groq / Gemini / Llama 3',
      'HuggingFace',
      'LLM evaluation',
    ],
  },
  {
    title: 'Vector & Retrieval',
    icon: Database,
    skills: [
      'pgvector',
      'ChromaDB',
      'Semantic search',
      'Document chunking',
      'PyMuPDF + EasyOCR',
      'Anti-hallucination patterns',
    ],
  },
  {
    title: 'Backend',
    icon: Cpu,
    skills: [
      'FastAPI',
      'Django & DRF',
      'Django Channels',
      'SQLAlchemy',
      'PostgreSQL',
      'WebSockets',
      'JWT auth',
    ],
  },
  {
    title: 'Frontend',
    icon: Layers,
    skills: ['React', 'Next.js', 'Astro', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Python & Data',
    icon: Code2,
    skills: [
      'Pandas / NumPy / SciPy',
      'Playwright',
      'Selenium',
      'Beautiful Soup',
      'Automation',
      'Data pipelines',
    ],
  },
  {
    title: 'Tooling',
    icon: Wrench,
    skills: [
      'Git / GitHub',
      'Docker (basics)',
      'Alembic',
      'Vercel',
      'Railway',
      'Supabase',
      'n8n',
      'LangSmith',
    ],
  },
]

export default function Skills() {
  return (
    <section className="section-wrap py-24">
      <Reveal>
        <p className="eyebrow">// skills</p>
        <h2 className="mt-4 max-w-xl font-display text-4xl tracking-[-.04em] text-white md:text-5xl">
          Tech I work with
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ title, icon: Icon, skills }, index) => (
          <Reveal key={title} delay={index * 0.06}>
            <SpotlightCard className="h-full rounded-2xl border border-line bg-panel p-6">
              {createElement(Icon, { className: 'text-neon', size: 22 })}
              <h3 className="mt-6 font-display text-xl text-white">{title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] text-slate-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
