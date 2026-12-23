import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { EASE_PREMIUM } from '../lib/theme'

interface BreadcrumbItem {
  label: string
  to?: string
}

interface PageHeroProps {
  eyebrow: string
  title: string
  highlight?: string
  description: string
  breadcrumbs?: BreadcrumbItem[]
  children?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/6 pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div className="bg-grid-architectural grid-mask-radial pointer-events-none absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#087CFF]/18 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 -bottom-24 h-72 w-72 rounded-full bg-[#795CFF]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#9BA8C7]"
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1
              return (
                <span key={crumb.label} className="inline-flex items-center gap-2">
                  {crumb.to && !isLast ? (
                    <Link to={crumb.to} className="transition-colors hover:text-[#00D4FF]">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? 'text-[#F5F7FF]' : ''}>{crumb.label}</span>
                  )}
                  {!isLast && <ChevronRight className="h-3.5 w-3.5 opacity-50" />}
                </span>
              )
            })}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_PREMIUM }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/28 bg-[#087CFF]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#00D4FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
            {eyebrow}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
          className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F7FF] sm:text-5xl lg:text-6xl"
        >
          {title}
          {highlight && (
            <>
              {' '}
              <span className="text-gradient-brand">{highlight}</span>
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_PREMIUM }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-[#9BA8C7] sm:text-lg"
        >
          {description}
        </motion.p>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
