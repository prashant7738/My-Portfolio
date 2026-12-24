import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig, motion as motionLib, useScroll } from 'motion/react'
const MotionDiv = motionLib.div
const MotionMain = motionLib.main
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { CursorGlow } from './components/ui'

const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const { pathname } = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <div className="noise relative isolate min-h-screen overflow-hidden bg-ink text-slate-200">
        <MotionDiv
          style={{ scaleX: scrollYProgress }}
          className="scrollbar fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-neon via-plasma to-flame"
        />
        <CursorGlow />
        <ScrollToTop />
        <Navbar />
        <MotionMain
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="grow"
        >
          <Outlet />
        </MotionMain>
        <Footer />
      </div>
    </MotionConfig>
  )
}
