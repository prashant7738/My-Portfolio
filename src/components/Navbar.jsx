import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion as motionLib } from 'motion/react'
import { ThemeToggle } from './ui'
const MotionDiv = motionLib.div
const MotionSpan = motionLib.span

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/publications', label: 'Research' },
  { to: '/contact', label: 'About & Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`section-wrap flex h-14 items-center justify-between rounded-full border border-line/80 bg-ink/80 px-4 backdrop-blur-xl transition-all duration-300 ${compact ? 'shadow-2xl shadow-black/30' : 'md:px-5'}`}
      >
        <Link to="/" className="font-mono text-sm font-semibold text-white">
          <span className="text-neon">&lt;</span>prashant
          <span className="text-neon">/&gt;</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className="relative rounded-full px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <MotionSpan
                      layoutId="active-nav"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[.07]"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className={isActive ? 'text-white' : ''}>{label}</span>
                </>
              )}
            </NavLink>
          ))}
          <ThemeToggle className="ml-2" />
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink transition-transform hover:scale-[1.03]"
          >
            <Download size={13} /> Resume
          </a>
        </div>
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            className="rounded-full p-2 text-white"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <MotionDiv
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="section-wrap mt-2 rounded-3xl border border-line bg-panel/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm ${isActive ? 'bg-white/[.07] text-white' : 'text-slate-400'}`
                }
              >
                {label}
              </NavLink>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-white py-3 text-sm font-bold text-ink"
            >
              <Download size={14} /> Resume
            </a>
          </MotionDiv>
        )}
      </AnimatePresence>
    </header>
  )
}
