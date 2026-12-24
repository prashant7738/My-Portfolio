import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import myPhoto from '../assets/profile.webp'
import { projects } from '../data/projects'
import { useRef } from 'react'
import { motion as motionLib, useScroll, useTransform } from 'motion/react'
import { CountUp, Magnetic, Marquee, Reveal, TiltCard, WordReveal } from './ui'
const MotionDiv = motionLib.div

const stats = [
  { value: `${projects.length}+`, label: 'Projects built' },
  {
    value: `${projects.filter((p) => p.live).length}`,
    label: 'Live deployments',
  },
  { value: '1', label: 'Research paper' },
  { value: '205', label: 'Tests in AnalyzeAI' },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -140])
  return (
    <section ref={ref} className="relative overflow-hidden border-b border-line/60">
      <div className="absolute inset-0 -z-10 bg-grid" />
      <MotionDiv style={{ y: glowY }} className="absolute inset-0 -z-10">
        <div className="drift absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-neon/[.10] blur-[120px]" />
        <div className="drift-slow absolute right-[-12rem] top-12 h-[34rem] w-[34rem] rounded-full bg-plasma/[.14] blur-[120px]" />
        <div className="drift absolute left-1/3 top-1/2 h-72 w-72 rounded-full bg-flame/[.06] blur-[110px]" />
      </MotionDiv>
      <div className="section-wrap grid items-center gap-14 pb-16 pt-36 md:grid-cols-[1.25fr_.75fr] md:pb-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[.03] px-3 py-2 font-mono text-[11px] text-emerald-300">
              <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Open to full-time,
              internship & remote roles
            </span>
          </Reveal>
          <h1 className="mt-7 max-w-3xl font-display text-5xl font-medium leading-[.98] tracking-[-.06em] text-white sm:text-7xl">
            <WordReveal text="Hi, I'm" delay={0.05} />{' '}
            <WordReveal text="Prashant Kafle" className="grad-text" delay={0.2} />
          </h1>
          <Reveal delay=".12">
            <p className="mt-6 font-mono text-sm text-neon">AI Engineer · Full-Stack Developer</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              I build <strong className="font-medium text-white">RAG pipelines</strong>,{' '}
              <strong className="font-medium text-white">multi-agent LLM systems</strong> and full-stack
              products that ship, not just notebooks. Computer Engineering student from Nepal, with deployed
              projects and published research.
            </p>
          </Reveal>
          <Reveal delay=".18">
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink shadow-[0_0_40px_-10px_var(--color-neon)] transition-transform hover:scale-[1.03]"
                >
                  View my work{' '}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-white hover:border-neon/50"
              >
                <Download size={16} /> Resume
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-white hover:border-neon/50"
              >
                <Mail size={16} /> Hire me
              </Link>
            </div>
          </Reveal>
          <Reveal delay=".24">
            <div className="mt-7 flex gap-4 text-slate-500">
              <a
                href="https://github.com/prashant7738"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-neon"
              >
                <Github size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/prashantkafle33"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-neon"
              >
                <Linkedin size={19} />
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay=".12" className="justify-self-center">
          <TiltCard>
            <MotionDiv style={{ y: photoY }} className="relative">
              <div className="absolute -inset-5 animate-pulse rounded-[2rem] bg-gradient-to-br from-neon/25 to-plasma/25 blur-2xl [animation-duration:4s]" />
              <div className="relative rounded-[2rem] border border-line bg-panel p-2 shadow-2xl">
                <img
                  src={myPhoto}
                  alt="Prashant Kafle"
                  loading="eager"
                  className="h-[24rem] w-64 rounded-[1.5rem] object-cover object-top md:h-[28rem] md:w-72"
                />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-ink/75 p-4 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[.18em] text-neon">
                    Currently building
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">Production-minded Gen AI systems</p>
                </div>
              </div>
            </MotionDiv>
          </TiltCard>
        </Reveal>
      </div>
      <div className="section-wrap grid grid-cols-2 gap-3 pb-16 md:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.06}>
            <div className="card-glow rounded-2xl border border-line/80 bg-white/[.02] p-5">
              <p className="font-display text-3xl tracking-tight text-white">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[.15em] text-slate-500">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <Marquee
        items={['Python', 'RAG', 'LangGraph', 'FastAPI', 'React', 'PostgreSQL', 'TypeScript', 'ECharts']}
      />
    </section>
  )
}
