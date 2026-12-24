import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { createElement } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line/70">
      <div className="section-wrap grid gap-12 py-16 md:grid-cols-[1.4fr_.7fr_.9fr]">
        <div>
          <p className="font-mono text-sm font-semibold text-white">
            <span className="text-neon">&lt;</span>prashant
            <span className="text-neon">/&gt;</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
            AI engineer building RAG systems, multi-agent workflows and full-stack products. Based in
            Lalitpur, Nepal, open to remote work.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-4 font-semibold text-white">Explore</p>
          <div className="grid gap-3 text-slate-500">
            <Link to="/projects" className="hover:text-neon">
              Projects
            </Link>
            <Link to="/publications" className="hover:text-neon">
              Research
            </Link>
            <Link to="/contact" className="hover:text-neon">
              About & Contact
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="hover:text-neon">
              Resume (PDF)
            </a>
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold text-white">Connect</p>
          <a
            href="mailto:prashantkafle7738@gmail.com"
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-neon"
          >
            <Mail size={15} /> prashantkafle7738@gmail.com
          </a>
          <div className="mt-5 flex gap-2">
            {[
              [Github, 'https://github.com/prashant7738', 'GitHub'],
              [Linkedin, 'https://www.linkedin.com/in/prashantkafle33', 'LinkedIn'],
              [Twitter, 'https://x.com/PrashantK7738', 'X'],
            ].map(([IconComponent, href, label]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="rounded-full border border-line p-2.5 text-slate-500 transition-colors hover:border-neon/50 hover:text-neon"
              >
                {createElement(IconComponent, { size: 16 })}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="section-wrap flex flex-col gap-3 border-t border-line/50 py-6 text-xs text-slate-600 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Prashant Kafle</span>
        <span className="font-mono">Built with React & Tailwind</span>
      </div>
    </footer>
  )
}
