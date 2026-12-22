import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import Hero from './Hero';
import Skills from './Skills';
import ProjectCard from './ProjectCard';
import { featuredProjects } from '../data/projects';

const HomePage = () => (
  <>
    <Hero />

    <section className="max-w-6xl mx-auto px-6 py-16">
      <p className="font-mono text-neon text-sm mb-2">// featured work</p>
      <div className="flex items-end justify-between mb-10 gap-4">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Projects that ship</h2>
        <Link to="/projects" className="hidden sm:inline-flex items-center gap-2 text-neon hover:text-white text-sm font-semibold">
          All projects <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {featuredProjects.map((p) => (
          <ProjectCard key={p.title} project={p} large />
        ))}
      </div>
      <Link to="/projects" className="sm:hidden mt-6 inline-flex items-center gap-2 text-neon text-sm font-semibold">
        All projects <ArrowRight size={16} />
      </Link>
    </section>

    <Skills />

    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="glass rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <div>
          <p className="font-mono text-neon text-sm mb-2">// research</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">Evaluating AI Agents with LLM-Based Judges</h2>
          <p className="text-slate-400 max-w-2xl">
            Comparing ROUGE-L, Bradley-Terry/Elo rankings and judge-human agreement for evaluating agent outputs.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link to="/publications" className="grad-bg text-ink font-bold px-5 py-3 rounded-lg inline-flex items-center gap-2">
            <BookOpen size={16} /> Details
          </Link>
          <a href="/IEEE-conference-template-062824.pdf" target="_blank" rel="noreferrer" className="glass text-white font-semibold px-5 py-3 rounded-lg inline-flex items-center gap-2 hover:border-neon/50 transition-colors">
            <FileText size={16} /> PDF
          </a>
        </div>
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-6 pb-10">
      <div className="rounded-3xl grad-bg p-px">
        <div className="rounded-3xl bg-ink px-8 py-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">Looking for an AI engineer?</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-6">I'm open to full-time, internship and remote opportunities. Let's talk.</p>
          <Link to="/contact" className="grad-bg text-ink font-bold px-7 py-3 rounded-lg inline-flex items-center gap-2">
            Get in touch <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default HomePage;
