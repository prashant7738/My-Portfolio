import { Brain, Database, Cpu, Layers, Code2, Wrench } from 'lucide-react';

const groups = [
  { title: 'Gen AI & LLMs', icon: <Brain size={22} className="text-neon" />, skills: ['LangChain', 'LangGraph', 'RAG pipelines', 'Prompt engineering', 'Agentic workflows', 'Groq / Gemini / Llama 3', 'HuggingFace', 'LLM evaluation'] },
  { title: 'Vector & Retrieval', icon: <Database size={22} className="text-neon" />, skills: ['pgvector', 'ChromaDB', 'Semantic search', 'Document chunking', 'PyMuPDF + EasyOCR', 'Anti-hallucination patterns'] },
  { title: 'Backend', icon: <Cpu size={22} className="text-neon" />, skills: ['FastAPI', 'Django & DRF', 'Django Channels', 'SQLAlchemy', 'PostgreSQL', 'WebSockets', 'JWT auth'] },
  { title: 'Frontend', icon: <Layers size={22} className="text-neon" />, skills: ['React', 'Next.js', 'Astro', 'TypeScript', 'Vite', 'Tailwind CSS'] },
  { title: 'Python & Data', icon: <Code2 size={22} className="text-neon" />, skills: ['Pandas / NumPy / SciPy', 'Playwright', 'Selenium', 'Beautiful Soup', 'Automation', 'Data pipelines'] },
  { title: 'Tooling', icon: <Wrench size={22} className="text-neon" />, skills: ['Git / GitHub', 'Docker (basics)', 'Alembic', 'Vercel', 'Railway', 'Supabase', 'n8n', 'LangSmith'] },
];

const Skills = () => (
  <section className="max-w-6xl mx-auto px-6 py-16">
    <p className="font-mono text-neon text-sm mb-2">// skills</p>
    <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-10">Tech I work with</h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {groups.map(({ title, icon, skills }) => (
        <div key={title} className="glass card-glow rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            {icon}
            <h3 className="font-display font-bold text-slate-100">{title}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="font-mono text-xs text-slate-300 bg-white/5 border border-line rounded px-2 py-1">{s}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
