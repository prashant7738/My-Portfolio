import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion as motionLib, useInView, useMotionValue, useSpring } from 'motion/react'
const MotionDiv = motionLib.div
const MotionSpan = motionLib.span

export const Reveal = ({ children, className = '', delay = 0, ...props }) => {
  const ref = useRef(null)
  const visible = useInView(ref, { once: true, margin: '-80px' })
  return (
    <MotionDiv
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </MotionDiv>
  )
}

export const SpotlightCard = ({ children, className = '' }) => {
  const ref = useRef(null)
  const move = (event) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    ref.current.style.setProperty('--x', `${event.clientX - rect.left}px`)
    ref.current.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={move} className={`spotlight relative overflow-hidden ${className}`}>
      {children}
    </div>
  )
}

export const TiltCard = ({ children, className = '' }) => {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 22 })
  const sy = useSpring(y, { stiffness: 180, damping: 22 })
  const move = (event) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set(((event.clientY - rect.top) / rect.height - 0.5) * -4)
    y.set(((event.clientX - rect.left) / rect.width - 0.5) * 4)
  }
  return (
    <MotionDiv
      ref={ref}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }}
      onMouseMove={move}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className={className}
    >
      {children}
    </MotionDiv>
  )
}

export const CountUp = ({ value }) => {
  const ref = useRef(null)
  const visible = useInView(ref, { once: true })
  const numeric = Number.parseInt(value, 10)
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!visible || Number.isNaN(numeric)) return
    let frame
    const started = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - started) / 850, 1)
      setCount(Math.floor(progress * numeric))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, numeric])
  return (
    <span ref={ref}>
      {Number.isNaN(numeric) ? value : `${count}${String(value).replace(String(numeric), '')}`}
    </span>
  )
}

export const Marquee = ({ items }) => (
  <div className="overflow-hidden border-y border-line/70 py-4">
    <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-8 whitespace-nowrap">
      {[...items, ...items].map((item, index) => (
        <span key={`${item}-${index}`} className="font-mono text-xs text-slate-400">
          <i className="mr-3 text-neon">✦</i>
          {item}
        </span>
      ))}
    </div>
  </div>
)

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const themeListeners = new Set()
const subscribeTheme = (callback) => {
  themeListeners.add(callback)
  return () => themeListeners.delete(callback)
}
const getTheme = () => (document.documentElement.classList.contains('light') ? 'light' : 'dark')

export const ThemeToggle = ({ className = '' }) => {
  // null on the server so the prerendered HTML never disagrees with the client
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => null)
  const toggle = (event) => {
    const next = theme === 'light' ? 'dark' : 'light'
    const apply = () => {
      document.documentElement.classList.toggle('light', next === 'light')
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', next === 'light' ? '#f6f6f3' : '#08090c')
      localStorage.setItem('theme', next)
      themeListeners.forEach((listener) => listener())
    }
    if (!document.startViewTransition || prefersReducedMotion()) return apply()
    const x = event.clientX || window.innerWidth / 2
    const y = event.clientY || 0
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-line text-slate-300 transition-colors hover:border-neon/50 hover:text-white ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme && (
          <MotionSpan
            key={theme}
            initial={{ y: 14, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -14, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </MotionSpan>
        )}
      </AnimatePresence>
    </button>
  )
}

const noop = () => () => {}
const canGlow = () => window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion()

export const CursorGlow = () => {
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const sx = useSpring(x, { stiffness: 140, damping: 24 })
  const sy = useSpring(y, { stiffness: 140, damping: 24 })
  const enabled = useSyncExternalStore(noop, canGlow, () => false)
  useEffect(() => {
    if (!enabled) return
    const move = (event) => {
      x.set(event.clientX - 300)
      y.set(event.clientY - 300)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])
  return (
    <MotionDiv
      aria-hidden="true"
      style={{
        x: sx,
        y: sy,
        opacity: enabled ? 1 : 0,
        background: 'radial-gradient(circle, var(--cursor-glow), transparent 65%)',
      }}
      className="pointer-events-none fixed left-0 top-0 -z-10 h-[600px] w-[600px] rounded-full transition-opacity duration-500"
    />
  )
}

export const Magnetic = ({ children, className = '', strength = 0.3 }) => {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 })
  const sy = useSpring(y, { stiffness: 220, damping: 15 })
  const move = (event) => {
    if (event.pointerType !== 'mouse') return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((event.clientX - rect.left - rect.width / 2) * strength)
    y.set((event.clientY - rect.top - rect.height / 2) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <MotionDiv
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`inline-block ${className}`}
    >
      {children}
    </MotionDiv>
  )
}

// className is applied per word so effects like background-clip: text survive the transform
export const WordReveal = ({ text, className = '', delay = 0 }) => (
  <>
    {text.split(' ').map((word, index) => (
      <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
        <MotionSpan
          className={`inline-block ${className}`}
          initial={{ y: '105%' }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.7,
            delay: delay + index * 0.07,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {index < text.split(' ').length - 1 ? '\u00a0' : ''}
        </MotionSpan>
      </span>
    ))}
  </>
)
