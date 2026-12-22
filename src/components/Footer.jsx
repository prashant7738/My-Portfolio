import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-line mt-10">
    <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
      <div>
        <p className="font-mono font-semibold text-slate-100 mb-3">
          <span className="text-neon">&lt;</span>prashant<span className="text-neon">/&gt;</span>
        </p>
        <p className="text-sm text-slate-400 max-w-xs">
          AI engineer building RAG systems, multi-agent workflows and full-stack products. Based in Lalitpur, Nepal, open to remote work.
        </p>
      </div>

      <div className="text-sm flex flex-col gap-2">
        <p className="text-slate-100 font-semibold mb-1">Explore</p>
        <Link to="/projects" className="text-slate-400 hover:text-neon">Projects</Link>
        <Link to="/publications" className="text-slate-400 hover:text-neon">Research</Link>
        <Link to="/contact" className="text-slate-400 hover:text-neon">About & Contact</Link>
        <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-neon">Resume (PDF)</a>
      </div>

      <div>
        <p className="text-slate-100 font-semibold mb-3 text-sm">Connect</p>
        <a href="mailto:prashantkafle7738@gmail.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-neon mb-4">
          <Mail size={16} /> prashantkafle7738@gmail.com
        </a>
        <div className="flex gap-3">
          {[
            [<Github size={18} />, 'https://github.com/prashant7738', 'GitHub'],
            [<Linkedin size={18} />, 'https://www.linkedin.com/in/prashantkafle33', 'LinkedIn'],
            [<Twitter size={18} />, 'https://x.com/PrashantK7738', 'X'],
          ].map(([icon, href, label]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="glass p-2.5 rounded-lg text-slate-400 hover:text-neon transition-colors">
              {icon}
            </a>
          ))}
        </div>
      </div>
    </div>
    <p className="text-center text-xs text-slate-600 pb-8 font-mono">© {new Date().getFullYear()} Prashant Kafle · Built with React & Tailwind</p>
  </footer>
);

export default Footer;
