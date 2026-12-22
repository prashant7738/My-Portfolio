import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/publications', label: 'Research' },
  { to: '/contact', label: 'About & Contact' },
];

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? 'text-neon' : 'text-slate-300 hover:text-white'}`;

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <nav className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between">
        <Link to="/" className="font-mono font-semibold text-slate-100">
          <span className="text-neon">&lt;</span>prashant<span className="text-neon">/&gt;</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="grad-bg text-ink text-sm font-bold px-4 py-2 rounded-lg inline-flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Download size={14} /> Resume
          </a>
        </div>

        <button className="md:hidden text-slate-100" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line bg-ink px-6 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end onClick={() => setOpen(false)} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="grad-bg text-ink font-bold text-center py-2.5 rounded-lg">
            Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
