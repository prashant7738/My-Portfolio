import { ArrowUpRight, Github } from 'lucide-react'
import { SpotlightCard } from './ui'

const colors = {
  'AI & Agents': 'from-teal-500/25 via-transparent to-indigo-500/20',
  'Full-Stack': 'from-indigo-500/25 via-transparent to-pink-500/20',
  'Data & Scraping': 'from-amber-500/20 via-transparent to-teal-500/20',
  'Learning & Games': 'from-pink-500/20 via-transparent to-indigo-500/20',
}

export const ProjectCover = ({ project }) => (
  <div
    className={`shine relative aspect-[16/8] overflow-hidden rounded-xl border border-line bg-gradient-to-br ${colors[project.category] || colors['Full-Stack']}`}
  >
    {project.image ? (
      <img
        src={project.image}
        alt={`${project.title} project preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
      />
    ) : (
      <div className="flex h-full flex-col justify-between p-5 pt-11">
        <span className="font-mono text-xs text-neon">PROJECT / {project.category}</span>
        <div>
          <div className="mb-2 h-px w-16 bg-neon/70" />
          <p className="max-w-sm font-display text-xl font-medium tracking-tight text-white">
            {project.title}
          </p>
        </div>
      </div>
    )}
    <div className="pointer-events-none absolute inset-x-0 top-0 h-7 border-b border-white/10 bg-ink/45 px-3">
      <div className="flex h-full items-center gap-1">
        <i className="h-1.5 w-1.5 rounded-full bg-rose-300/70" />
        <i className="h-1.5 w-1.5 rounded-full bg-amber-300/70" />
        <i className="h-1.5 w-1.5 rounded-full bg-emerald-300/70" />
      </div>
    </div>
  </div>
)

export default function ProjectCard({ project, large = false }) {
  return (
    <article
      className={`card-glow group h-full rounded-2xl border border-line bg-panel/70 p-3 ${large ? 'md:p-4' : ''}`}
    >
      <SpotlightCard className="rounded-xl">
        <ProjectCover project={project} />
      </SpotlightCard>
      <div className="px-2 pb-2 pt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.14em] text-neon">{project.category}</p>
            <h3
              className={`mt-2 font-display font-medium tracking-tight text-white ${large ? 'text-2xl' : 'text-lg'}`}
            >
              {project.title}
            </h3>
          </div>
          <div className="flex gap-2">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="rounded-full border border-line p-2 text-slate-400 hover:border-neon/50 hover:text-neon"
              >
                <ArrowUpRight size={15} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} source code`}
                className="rounded-full border border-line p-2 text-slate-400 hover:border-neon/50 hover:text-neon"
              >
                <Github size={15} />
              </a>
            )}
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-400">{project.summary}</p>
        {project.highlights && (
          <ul className="mt-4 grid gap-2 text-xs text-slate-300 sm:grid-cols-2">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span className="text-neon">↳</span>
                {highlight}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/[.04] px-2.5 py-1 font-mono text-[10px] text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
