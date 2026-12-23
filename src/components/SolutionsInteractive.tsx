import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { solutions } from '../data/solutions'
import { getServiceBySlug } from '../data/services'
import { IconResolver } from './IconResolver'
import { AccentPillClass, EASE_PREMIUM } from '../lib/theme'

interface SolutionsInteractiveProps {
  compact?: boolean
}

export function SolutionsInteractive({ compact = false }: SolutionsInteractiveProps) {
  const [activeId, setActiveId] = useState<string>(solutions[0].id)
  const activeSolution = solutions.find((s) => s.id === activeId) ?? solutions[0]
  const accent = AccentPillClass(activeSolution.accent)

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* Left Interactive Selector List */}
      <div
        className="flex flex-col gap-2.5 lg:col-span-5"
        role="tablist"
        aria-label="Solution categories"
      >
        {solutions.map((solution) => {
          const isSelected = solution.id === activeSolution.id
          const itemAccent = AccentPillClass(solution.accent)

          return (
            <button
              key={solution.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`solution-panel-${solution.id}`}
              onClick={() => setActiveId(solution.id)}
              className={`group relative flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all duration-300 sm:px-5 ${
                isSelected
                  ? 'border-[#00D4FF]/45 bg-[#101B35]/88 shadow-[0_18px_40px_-24px_rgba(8,124,255,0.65)]'
                  : 'border-white/8 bg-[#0C1429]/50 hover:border-white/18 hover:bg-[#101B35]/55'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={compact ? 'solution-indicator-home' : 'solution-indicator-page'}
                  transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                  className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-gradient-to-b from-[#00D4FF] via-[#087CFF] to-[#795CFF]"
                />
              )}

              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  isSelected
                    ? `${itemAccent.iconBg} ${itemAccent.iconText}`
                    : 'border-white/10 bg-white/[0.03] text-[#9BA8C7] group-hover:text-[#F5F7FF]'
                }`}
              >
                <IconResolver name={solution.iconName} className="h-4.5 w-4.5" />
              </span>

              <div className="min-w-0 flex-1">
                <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-[#9BA8C7]/75">
                  {solution.number}
                </span>
                <h3
                  className={`mt-0.5 font-display text-[15px] font-semibold leading-snug transition-colors ${
                    isSelected ? 'text-[#F5F7FF]' : 'text-[#F5F7FF]/80 group-hover:text-[#F5F7FF]'
                  }`}
                >
                  {solution.title}
                </h3>
              </div>

              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                  isSelected
                    ? 'translate-x-0 text-[#00D4FF] opacity-100'
                    : '-translate-x-1 text-[#9BA8C7] opacity-0 group-hover:translate-x-0 group-hover:opacity-80'
                }`}
              />
            </button>
          )
        })}
      </div>

      {/* Right Interactive Detail Panel */}
      <div className="lg:col-span-7">
        <div className="glass-panel relative h-full overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="bg-grid-fine pointer-events-none absolute inset-0 opacity-45" />
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#087CFF]/15 blur-3xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.id}
              id={`solution-panel-${activeSolution.id}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              className="relative flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${accent.iconBg} ${accent.iconText}`}
                  >
                    <IconResolver name={activeSolution.iconName} className="h-3.5 w-3.5" />
                    Solution {activeSolution.number}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F5F7FF] sm:text-3xl">
                  {activeSolution.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#9BA8C7]">
                  {activeSolution.summary}
                </p>

                {/* Challenge & Approach Cards */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/8 bg-[#080D1B]/65 p-4">
                    <p className="font-display text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9BA8C7]">
                      The Challenge
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]/95">
                      {activeSolution.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#00D4FF]/18 bg-[#087CFF]/[0.06] p-4">
                    <p className="font-display text-[11px] font-semibold tracking-[0.18em] uppercase text-[#00D4FF]">
                      Our Approach
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#F5F7FF]/88">
                      {activeSolution.approach}
                    </p>
                  </div>
                </div>

                {/* Associated Capabilities */}
                <div className="mt-7">
                  <p className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#F5F7FF]">
                    Associated Capabilities
                  </p>
                  <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {activeSolution.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-white/[0.025] px-3.5 py-2.5 text-sm text-[#F5F7FF]/88"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Related Outcomes */}
                {!compact && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeSolution.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#9BA8C7]"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Related Services & CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#9BA8C7]">Related:</span>
                  {activeSolution.relatedServiceSlugs.map((slug) => {
                    const service = getServiceBySlug(slug)
                    if (!service) return null
                    return (
                      <Link
                        key={slug}
                        to={`/services/${slug}`}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-xs font-medium text-[#F5F7FF]/88 transition hover:border-[#00D4FF]/45 hover:text-[#00D4FF]"
                      >
                        {service.shortTitle}
                      </Link>
                    )
                  })}
                </div>

                <Link
                  to="/contact#enquiry-form"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] transition hover:text-[#F5F7FF]"
                >
                  Discuss this solution
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
