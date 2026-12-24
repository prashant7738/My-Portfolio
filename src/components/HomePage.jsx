import { ArrowRight, BookOpen, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Magnetic, Reveal } from './ui'
import Hero from './Hero'
import Skills from './Skills'
import ProjectCard from './ProjectCard'
import { featuredProjects } from '../data/projects'

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="section-wrap py-24">
        <Reveal>
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="eyebrow">// selected work</p>
              <h2 className="mt-4 font-display text-4xl tracking-[-.04em] text-white md:text-5xl">
                Projects that ship.
              </h2>
            </div>
            <Link
              to="/projects"
              className="hidden items-center gap-2 text-sm text-neon hover:text-white sm:flex"
            >
              All projects <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 0.05}
              className={
                featuredProjects.length % 2 === 1 && index === featuredProjects.length - 1
                  ? 'lg:col-span-2 lg:mx-auto lg:w-[calc(50%-0.625rem)]'
                  : ''
              }
            >
              <ProjectCard project={project} large={index < 2} />
            </Reveal>
          ))}
        </div>
        <Link to="/projects" className="mt-6 inline-flex items-center gap-2 text-sm text-neon sm:hidden">
          All projects <ArrowRight size={15} />
        </Link>
      </section>
      <Skills />
      <section className="section-wrap pb-24">
        <Reveal>
          <div className="spin-border rounded-3xl">
            <div className="flex flex-col gap-8 rounded-3xl bg-panel p-8 md:flex-row md:items-center md:justify-between md:p-10">
              <div>
                <p className="eyebrow">// research</p>
                <h2 className="mt-4 max-w-2xl font-display text-2xl tracking-tight text-white md:text-3xl">
                  Evaluating AI Agents with LLM-Based Judges
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                  Comparing ROUGE-L, Bradley-Terry/Elo rankings and judge-human agreement for evaluating agent
                  outputs.
                </p>
              </div>
              <div className="flex shrink-0 gap-3">
                <Link
                  to="/publications"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink"
                >
                  <BookOpen size={15} /> Details
                </Link>
                <a
                  href="/IEEE-conference-template-062824.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-white"
                >
                  <FileText size={15} /> PDF
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="section-wrap pb-10">
        <Reveal>
          <div className="spin-border rounded-3xl">
            <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-16 text-center md:px-12">
              <div className="drift pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-neon/15 to-plasma/15 blur-[90px]" />
              <p className="eyebrow">Have a problem worth solving?</p>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl tracking-[-.04em] text-white md:text-5xl">
                Let's build something useful.
              </h2>
              <Magnetic className="mt-8">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink shadow-[0_0_40px_-10px_var(--color-neon)]"
                >
                  Start a conversation{' '}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
