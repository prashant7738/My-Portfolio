import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects, categories } from '../data/projects';

const Projects = () => {
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 min-h-screen">
      <p className="font-mono text-neon text-sm mb-2">// projects</p>
      <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">Everything I've built</h1>
      <p className="text-slate-400 max-w-2xl mb-8">
        AI agents, RAG systems, full-stack apps and data projects, all pulled from my GitHub.
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`font-mono text-xs px-4 py-2 rounded-full border transition-colors ${
              active === c ? 'grad-bg text-ink border-transparent font-bold' : 'border-line text-slate-300 hover:border-neon/50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {shown.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      <div className="text-center mt-12">
        <a href="https://github.com/prashant7738?tab=repositories" target="_blank" rel="noreferrer" className="text-neon hover:text-white font-semibold text-sm">
          See all repositories on GitHub →
        </a>
      </div>
    </section>
  );
};

export default Projects;
