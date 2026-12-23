import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { ScrollProgress, ScrollToTop } from './MotionPrimitives'
import { EASE_PREMIUM } from '../lib/theme'

export function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="relative flex min-h-screen flex-col bg-[#080D1B] text-[#F5F7FF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-[#00D4FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080D1B]"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <motion.main
        id="main-content"
        key={pathname}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: EASE_PREMIUM }}
        className="flex-1"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}
