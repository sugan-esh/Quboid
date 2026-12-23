import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Clock } from 'lucide-react'
import { insightCategories, insights } from '../data/insights'
import { PageHero } from '../components/PageHero'
import { FinalCta } from '../components/FinalCta'
import { SeoHead } from '../components/SeoHead'
import { AccentPillClass, EASE_PREMIUM } from '../lib/theme'

export function InsightsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof insightCategories)[number]>('All')

  const filtered =
    selectedCategory === 'All'
      ? insights
      : insights.filter((article) => article.category === selectedCategory)

  return (
    <>
      <SeoHead
        title="Insights & Engineering Perspectives"
        description="Practical perspectives from QuboidTech on legacy modernization, applied AI, resilient API design, and right-sized cloud architecture."
      />

      <PageHero
        eyebrow="Insights"
        title="Perspectives on Engineering,"
        highlight="Architecture & Innovation."
        description="Practical notes and architectural viewpoints designed to help technology leaders and builders make clearer decisions."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Insights' }]}
      >
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter insights">
          {insightCategories.map((category) => {
            const active = category === selectedCategory
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? 'border-[#00D4FF]/55 bg-[#00D4FF]/14 text-[#F5F7FF]'
                    : 'border-white/10 bg-white/[0.03] text-[#9BA8C7] hover:border-white/25 hover:text-[#F5F7FF]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((article, idx) => {
              const accent = AccentPillClass(article.accent)
              return (
                <motion.div
                  key={article.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_PREMIUM }}
                >
                  <Link
                    to={`/insights/${article.slug}`}
                    className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 hover:-translate-y-1 sm:p-8"
                  >
                    <div
                      className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-35 blur-2xl transition-opacity duration-500 group-hover:opacity-90`}
                    />

                    <div className="relative">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${accent.iconBg} ${accent.iconText}`}
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#9BA8C7]">
                          <Clock className="h-3.5 w-3.5" />
                          {article.readTime}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-2xl font-semibold leading-snug text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF]">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#9BA8C7] sm:text-base">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="relative mt-7 flex items-center justify-between border-t border-white/8 pt-4">
                      <span className="text-xs text-[#9BA8C7]/75">{article.dateLabel}</span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] group-hover:text-[#F5F7FF]">
                        Read Article
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
