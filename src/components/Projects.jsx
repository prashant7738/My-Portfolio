import { useState } from 'react'
import { AnimatePresence, motion as motionLib } from 'motion/react'
import ProjectCard from './ProjectCard'
import { projects, categories } from '../data/projects'
import { Reveal } from './ui'

const MotionDiv = motionLib.div
const MotionSpan = motionLib.span

export default function Projects() {
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? projects : projects.filter((project) => project.category === active)

  return (
    <section className="section-wrap min-h-screen pb-20 pt-36">
      <Reveal>
        <p className="eyebrow">// projects</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl tracking-[-.05em] text-white md:text-7xl">
          Everything I've built.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400">
          AI agents, RAG systems, full-stack apps and data projects, all pulled from my GitHub.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className="relative rounded-full border border-line px-4 py-2 font-mono text-[11px] text-slate-400 transition-colors hover:text-white"
          >
            {active === category && (
              <MotionSpan
                layoutId="filter-indicator"
                className="absolute inset-0 -z-10 rounded-full bg-white/[.1]"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className={active === category ? 'text-white' : ''}>{category}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="popLayout">
        <MotionDiv layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((project) => (
            <MotionDiv
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={project} />
            </MotionDiv>
          ))}
        </MotionDiv>
      </AnimatePresence>

      <p className="mt-14 text-center">
        <a
          href="https://github.com/prashant7738?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-neon hover:text-white"
        >
          See all repositories on GitHub →
        </a>
      </p>
    </section>
  )
}
