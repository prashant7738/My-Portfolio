import { CalendarDays, FileText, Github, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './ui'

export default function Publications() {
  return (
    <section className="section-wrap min-h-screen pb-20 pt-36">
      <Reveal>
        <p className="eyebrow">// research</p>
        <h1 className="mt-4 font-display text-5xl tracking-[-.05em] text-white md:text-7xl">Publications.</h1>
      </Reveal>
      <Reveal delay=".08">
        <article className="spin-border mt-12 rounded-3xl">
          <div className="rounded-3xl bg-panel p-8 md:p-12">
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div className="flex min-h-64 flex-col justify-between rounded-2xl border border-line bg-gradient-to-br from-neon/10 via-ink to-plasma/10 p-6">
                <span className="font-mono text-[10px] uppercase tracking-[.18em] text-neon">
                  Paper / 2026
                </span>
                <div>
                  <div className="mb-4 h-px w-20 bg-neon" />
                  <p className="font-display text-3xl tracking-tight text-white">
                    Evaluating AI Agents with LLM-Based Judges
                  </p>
                </div>
              </div>
              <div>
                <span className="rounded-full border border-neon/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[.14em] text-neon">
                  Undergraduate research
                </span>
                <h2 className="mt-5 font-display text-3xl tracking-tight text-white md:text-4xl">
                  Evaluating AI Agents with LLM-Based Judges
                </h2>
                <div className="mt-6 grid gap-3 text-sm text-slate-400">
                  <p className="flex items-center gap-2">
                    <Users size={15} className="text-neon" /> Prashant Kafle, Sunil Paudel
                  </p>
                  <p className="flex items-center gap-2">
                    <CalendarDays size={15} className="text-neon" /> Undergraduate research paper, 2026
                  </p>
                </div>
                <p className="mt-6 leading-7 text-slate-400">
                  A comparative study on evaluating agent outputs using ROUGE-L, Bradley-Terry, Elo-style
                  rankings and judge-human agreement analysis on GAIA-style tasks. The code is open source in
                  the Agent Eval Pipeline repository.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="/IEEE-conference-template-062824.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink"
                  >
                    <FileText size={15} /> Read paper
                  </a>
                  <a
                    href="https://github.com/prashant7738/Agent_Eval_Pipeline"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Github size={15} /> View code
                  </a>
                  <Link
                    to="/projects"
                    className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-white"
                  >
                    More projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  )
}
