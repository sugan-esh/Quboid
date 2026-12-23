import { useState } from 'react'
import { motion } from 'framer-motion'
import { techEcosystem } from '../data/site'
import { Reveal } from './MotionPrimitives'
import { AccentPillClass, EASE_PREMIUM } from '../lib/theme'

export function TechEcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>('all')

  const visibleCategories =
    selectedId === 'all'
      ? techEcosystem
      : techEcosystem.filter((cat) => cat.id === selectedId)

  return (
    <div>
      {/* Filter tabs */}
      <Reveal y={14} className="mb-10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedId('all')}
          className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
            selectedId === 'all'
              ? 'border-[#00D4FF]/55 bg-[#00D4FF]/14 text-[#F5F7FF] shadow-[0_0_20px_-8px_rgba(0,212,255,0.6)]'
              : 'border-white/10 bg-white/[0.03] text-[#9BA8C7] hover:border-white/25 hover:text-[#F5F7FF]'
          }`}
        >
          All Capabilities
        </button>
        {techEcosystem.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedId(cat.id)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
              selectedId === cat.id
                ? 'border-[#00D4FF]/55 bg-[#00D4FF]/14 text-[#F5F7FF] shadow-[0_0_20px_-8px_rgba(0,212,255,0.6)]'
                : 'border-white/10 bg-white/[0.03] text-[#9BA8C7] hover:border-white/25 hover:text-[#F5F7FF]'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </Reveal>

      {/* Ecosystem Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((cat, idx) => {
          const accent = AccentPillClass(cat.accent)
          const isWide = selectedId === 'all' && (cat.id === 'backend' || cat.id === 'ai')

          return (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_PREMIUM }}
              className={`glass-card group relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                isWide ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FF]">
                    {cat.category}
                  </h3>
                  <span className={`h-2 w-2 rounded-full ${accent.dot} shadow-[0_0_10px_currentColor]`} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">{cat.summary}</p>
              </div>

              <div className={`mt-6 grid gap-3 ${isWide ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
                {cat.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/8 bg-[#080D1B]/65 px-4 py-3 transition-colors duration-250 group-hover:border-white/14 hover:!border-[#00D4FF]/40"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-display text-xs font-bold tracking-wider ${accent.iconBg} ${accent.iconText}`}
                    >
                      {tech.glyph}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-semibold text-[#F5F7FF]">
                        {tech.name}
                      </div>
                      <div className="truncate text-xs text-[#9BA8C7]">{tech.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      <p className="mt-6 text-xs text-[#9BA8C7]/75">
        Technologies listed above represent QuboidTech engineering capabilities and architectural focus areas — not third-party certifications or formal vendor partnerships.
      </p>
    </div>
  )
}
