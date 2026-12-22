import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, large = false }) => (
  <article className={`glass card-glow rounded-2xl flex flex-col ${large ? 'p-7' : 'p-5'}`}>
    <div className="flex items-start justify-between gap-3 mb-3">
      <h3 className={`font-display font-bold text-slate-100 ${large ? 'text-xl' : 'text-lg'}`}>{project.title}</h3>
      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-neon border border-neon/30 rounded px-2 py-0.5">
        {project.category}
      </span>
    </div>

    <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.summary}</p>

    {project.highlights && (
      <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1 mb-4">
        {project.highlights.map((h) => (
          <li key={h} className="text-xs text-slate-300 flex gap-2">
            <span className="text-neon">▹</span>
            {h}
          </li>
        ))}
      </ul>
    )}

    <div className="flex flex-wrap gap-1.5 mb-5">
      {project.tags.map((t) => (
        <span key={t} className="font-mono text-[11px] text-slate-400 bg-white/5 rounded px-2 py-0.5">
          {t}
        </span>
      ))}
    </div>

    <div className="mt-auto flex gap-4 text-sm font-semibold">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-neon hover:text-white transition-colors">
          <ExternalLink size={15} /> Live demo
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
          <Github size={15} /> Code
        </a>
      )}
    </div>
  </article>
);

export default ProjectCard;
