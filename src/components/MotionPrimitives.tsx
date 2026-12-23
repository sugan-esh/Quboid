import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { EASE_PREMIUM } from '../lib/theme'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

export function Reveal({ children, delay = 0, y = 24, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeaderProps {
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const centered = align === 'center'

  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'} ${className}`}
    >
      <Reveal y={14}>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/25 bg-[#087CFF]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#00D4FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08} y={20}>
        <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#F5F7FF] sm:text-4xl lg:text-[2.85rem]">
          {title}
          {highlight && (
            <>
              {' '}
              <span className="text-gradient-brand">{highlight}</span>
            </>
          )}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.14} y={18}>
          <p
            className={`mt-4 text-base leading-relaxed text-[#9BA8C7] sm:text-[1.0625rem] ${
              centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#087CFF] via-[#00D4FF] to-[#795CFF]"
      aria-hidden="true"
    />
  )
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}
