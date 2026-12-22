import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import myPhoto from '../assets/my-image-2.jpeg';
import { projects } from '../data/projects';

const stats = [
  { value: `${projects.length}+`, label: 'Projects built' },
  { value: `${projects.filter((p) => p.live).length}`, label: 'Live deployments' },
  { value: '1', label: 'Research paper' },
  { value: '205', label: 'Tests in AnalyzeAI' },
];

const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0 bg-grid -z-10" />
    <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-neon/15 blur-3xl -z-10" />
    <div className="absolute top-20 -right-32 w-[28rem] h-[28rem] rounded-full bg-plasma/20 blur-3xl -z-10" />

    <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
      <div className="fade-up">
        <span className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-mono text-emerald-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Open to full-time, internship &amp; remote roles
        </span>

        <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-5">
          Hi, I'm <span className="grad-text">Prashant Kafle</span>
        </h1>

        <p className="font-mono text-lg md:text-xl text-neon cursor mb-6">AI Engineer · Full-Stack Developer</p>

        <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8">
          I build <span className="text-white font-semibold">RAG pipelines</span>, <span className="text-white font-semibold">multi-agent LLM systems</span> and
          full-stack products that ship, not just notebooks. Computer Engineering student from Nepal, with deployed projects and published research.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          <Link to="/projects" className="grad-bg text-ink font-bold px-6 py-3 rounded-lg inline-flex items-center gap-2 hover:opacity-90 transition-opacity">
            View my work <ArrowRight size={18} />
          </Link>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="glass text-white font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 hover:border-neon/50 transition-colors">
            <Download size={18} /> Resume
          </a>
          <Link to="/contact" className="glass text-white font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 hover:border-neon/50 transition-colors">
            <Mail size={18} /> Hire me
          </Link>
        </div>

        <div className="flex gap-4 text-slate-400">
          <a href="https://github.com/prashant7738" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-neon"><Github size={22} /></a>
          <a href="https://www.linkedin.com/in/prashantkafle33" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-neon"><Linkedin size={22} /></a>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative float">
          <div className="absolute -inset-1 rounded-3xl grad-bg blur-lg opacity-60" />
          <img src={myPhoto} alt="Prashant Kafle" className="relative w-64 h-72 md:w-72 md:h-80 object-cover rounded-3xl border border-line" />
        </div>
      </div>
    </div>

    <div className="max-w-6xl mx-auto px-6 pb-16 grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="glass rounded-xl p-5 text-center">
          <p className="font-display text-3xl font-bold grad-text">{s.value}</p>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">{s.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Hero;
