import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { serviceCategories, services } from '../data/services'
import { PageHero } from '../components/PageHero'
import { IconResolver } from '../components/IconResolver'
import { WorkflowTimeline } from '../components/WorkflowTimeline'
import { FinalCta } from '../components/FinalCta'
import { SeoHead } from '../components/SeoHead'
import { SectionHeader } from '../components/MotionPrimitives'
import { AccentPillClass, EASE_PREMIUM } from '../lib/theme'

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof serviceCategories)[number]>('All')

  const filteredServices =
    selectedCategory === 'All'
      ? services
      : services.filter((service) => service.category === selectedCategory)

  return (
    <>
      <SeoHead
        title="Technology Services"
        description="Explore QuboidTech's full portfolio of IT consulting, custom software engineering, web & mobile development, AI, cloud & DevOps, CRM/ERP, API integration, UI/UX design, and maintenance services."
      />

      <PageHero
        eyebrow="Capabilities & Services"
        title="Technology Services Built"
        highlight="Around Your Business."
        description="From strategic advisory and product design to resilient software engineering, cloud modernization, and applied AI — every engagement is shaped around real operational outcomes."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      >
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter services by category">
          {serviceCategories.map((category) => {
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
                    ? 'border-[#00D4FF]/55 bg-[#00D4FF]/14 text-[#F5F7FF] shadow-[0_0_20px_-8px_rgba(0,212,255,0.6)]'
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
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, idx) => {
              const accent = AccentPillClass(service.accent)
              return (
                <motion.div
                  key={service.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_PREMIUM }}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 hover:-translate-y-1"
                  >
                    <div
                      className={`pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-30 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div className="relative">
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accent.iconBg} ${accent.iconText}`}
                        >
                          <IconResolver name={service.iconName} className="h-5.5 w-5.5" />
                        </span>
                        <span className="font-display text-xs font-semibold text-[#9BA8C7]/65">
                          {service.number}
                        </span>
                      </div>

                      <div className="mt-5 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10.5px] font-medium text-[#9BA8C7]">
                        {service.category}
                      </div>

                      <h2 className="mt-3 font-display text-xl font-semibold text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF]">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#9BA8C7]">
                        {service.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {service.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/8 bg-[#080D1B]/70 px-2 py-0.5 text-[11px] text-[#9BA8C7]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative mt-7 flex items-center justify-between border-t border-white/8 pt-4">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D4FF] group-hover:text-[#F5F7FF]">
                        Explore Service
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#9BA8C7]/55 transition group-hover:text-[#00D4FF]" />
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-white/6 bg-[#060B18]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Delivery Process"
            title="How We Turn Requirements Into"
            highlight="Reliable Systems."
            align="center"
            className="mb-14"
          />
          <WorkflowTimeline />
        </div>
      </section>

      <FinalCta />
    </>
  )
}
