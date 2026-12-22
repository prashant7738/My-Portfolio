import { FileText, Users, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

const Publications = () => (
  <section className="max-w-4xl mx-auto px-6 py-16 min-h-screen">
    <p className="font-mono text-neon text-sm mb-2">// research</p>
    <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-10">Publications</h1>

    <article className="glass rounded-3xl p-8 md:p-10">
      <span className="font-mono text-[10px] uppercase tracking-wider text-neon border border-neon/30 rounded px-2 py-0.5">Paper</span>
      <h2 className="font-display text-2xl md:text-3xl font-bold text-white mt-4 mb-4">Evaluating AI Agents with LLM-Based Judges</h2>

      <div className="space-y-2 text-sm text-slate-300 mb-6">
        <p className="flex items-center gap-2"><Users size={16} className="text-neon" /> Prashant Kafle, Sunil Paudel</p>
        <p className="flex items-center gap-2"><CalendarDays size={16} className="text-neon" /> Undergraduate research paper, 2026</p>
      </div>

      <p className="text-slate-400 leading-relaxed mb-6">
        A comparative study on evaluating agent outputs using ROUGE-L, Bradley-Terry, Elo-style rankings and judge-human agreement analysis on GAIA-style tasks.
        The code is open source in the Agent Eval Pipeline repository.
      </p>

      <div className="flex flex-wrap gap-3">
        <a href="/IEEE-conference-template-062824.pdf" target="_blank" rel="noreferrer" className="grad-bg text-ink font-bold px-5 py-3 rounded-lg inline-flex items-center gap-2">
          <FileText size={16} /> Read paper
        </a>
        <a href="https://github.com/prashant7738/Agent_Eval_Pipeline" target="_blank" rel="noreferrer" className="glass text-white font-semibold px-5 py-3 rounded-lg hover:border-neon/50 transition-colors">
          View code
        </a>
        <Link to="/projects" className="glass text-white font-semibold px-5 py-3 rounded-lg hover:border-neon/50 transition-colors">
          More projects
        </Link>
      </div>
    </article>
  </section>
);

export default Publications;
