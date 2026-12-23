import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { siteConfig, valuePropositions, whyQuboidTech } from '../data/site'
import { services } from '../data/services'
import { industries } from '../data/industries'
import { HeroCuboidVisual } from '../components/HeroCuboidVisual'
import { ParticleField } from '../components/ParticleField'
import { ArchitecturalSplitVisual } from '../components/ArchitecturalSplitVisual'
import { SolutionsInteractive } from '../components/SolutionsInteractive'
import { IndustryMotif } from '../components/IndustryMotif'
import { WorkflowTimeline } from '../components/WorkflowTimeline'
import { TechEcosystemSection } from '../components/TechEcosystemSection'
import { FinalCta } from '../components/FinalCta'
import { IconResolver } from '../components/IconResolver'
import { SeoHead } from '../components/SeoHead'
import { Reveal, SectionHeader } from '../components/MotionPrimitives'
import { AccentPillClass, EASE_PREMIUM } from '../lib/theme'

export function HomePage() {
  return (
    <>
      <SeoHead
        title="QuboidTech — Engineering Ideas. Empowering Businesses."
        description="QuboidTech partners with businesses to design, engineer, and deliver scalable digital solutions — from strategic IT consulting to custom software, AI, and cloud architecture."
      />

      {/* ================================================================
          HERO SECTION — FULL-SCREEN SIGNATURE BRAND EXPERIENCE
      ================================================================ */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 lg:pt-20">
        {/* Background Layer: Grid, Glows, Subtle Particles */}
        <div className="bg-grid-architectural grid-mask-radial pointer-events-none absolute inset-0 opacity-85" />
        <ParticleField />
        <div className="pointer-events-none absolute top-[-14%] left-[-8%] h-[520px] w-[520px] rounded-full bg-[#087CFF]/18 blur-[120px]" />
        <div className="pointer-events-none absolute right-[-6%] bottom-[-10%] h-[520px] w-[520px] rounded-full bg-[#795CFF]/16 blur-[130px]" />
        <div className="pointer-events-none absolute top-[24%] right-[22%] h-[340px] w-[340px] rounded-full bg-[#00D4FF]/12 blur-[100px]" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_PREMIUM }}
              >
                <span className="inline-flex items-center gap-2.5 rounded-full border border-[#00D4FF]/28 bg-[#087CFF]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#00D4FF] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
                  {siteConfig.tagline}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EASE_PREMIUM }}
                className="mt-6 font-display text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.035em] text-[#F5F7FF] sm:text-6xl xl:text-[4.35rem]"
              >
                Technology That Moves{' '}
                <span className="text-gradient-brand">Your Business</span> Forward.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.16, ease: EASE_PREMIUM }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[#9BA8C7] sm:text-lg"
              >
                We partner with businesses to design, engineer and deliver intelligent digital
                solutions. From strategic technology consulting to custom software development, we
                turn complex challenges into meaningful business outcomes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.24, ease: EASE_PREMIUM }}
                className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
              >
                <a
                  href="#services"
                  className="btn-primary-brand inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact#enquiry-form"
                  className="btn-secondary-brand inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
                >
                  <span>Let&apos;s Discuss Your Project</span>
                  <ArrowUpRight className="h-4 w-4 text-[#00D4FF]" />
                </Link>
              </motion.div>

              {/* Restrained capability focus strip — no invented numbers or claims */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.34, ease: EASE_PREMIUM }}
                className="mt-12 grid max-w-xl grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3"
              >
                {[
                  { label: 'Advisory', value: 'IT Strategy' },
                  { label: 'Delivery', value: 'Custom Engineering' },
                  { label: 'Scale', value: 'Cloud & AI Systems' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9BA8C7]/75">
                      {item.label}
                    </div>
                    <div className="mt-1 font-display text-sm font-medium text-[#F5F7FF]">
                      {item.value}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Signature 3D Geometric Q Visual */}
            <div className="lg:col-span-5">
              <HeroCuboidVisual />
            </div>
          </div>
        </div>

        {/* Subtle Animated Scroll Indicator */}
        <motion.a
          href="#value-proposition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          aria-label="Scroll to value proposition section"
          className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#9BA8C7]/80 transition hover:text-[#00D4FF] md:flex"
        >
          <span>Scroll</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#9BA8C7]/35 p-1 transition group-hover:border-[#00D4FF]/65">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]"
            />
          </span>
          <ChevronDown className="h-3.5 w-3.5 opacity-60" />
        </motion.a>
      </section>

      {/* ================================================================
          TRUST / VALUE PROPOSITION SECTION
      ================================================================ */}
      <section
        id="value-proposition"
        className="relative overflow-hidden border-t border-white/6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-[#087CFF]/10 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Our Philosophy"
            title="Technology Is More Than Code."
            highlight="It's a Business Advantage."
            description="Strong engineering only delivers real impact when aligned with clear strategy, seamless workflows, and thoughtful adaptability."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {valuePropositions.map((item, idx) => {
              const accent = AccentPillClass(item.accent)
              return (
                <Reveal key={item.number} delay={idx * 0.08} y={24}>
                  <article className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 hover:-translate-y-1">
                    <div
                      className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accent.iconBg} ${accent.iconText} transition-transform duration-300 group-hover:scale-105`}
                        >
                          <IconResolver name={item.iconName} className="h-5.5 w-5.5" />
                        </span>
                        <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#9BA8C7]/60">
                          {item.number}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-xl font-semibold text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#9BA8C7]">
                        {item.description}
                      </p>
                    </div>

                    <div className="relative mt-7 h-px w-full bg-gradient-to-r from-[#00D4FF]/35 via-white/10 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SERVICES PORTFOLIO SECTION
      ================================================================ */}
      <section
        id="services"
        className="relative overflow-hidden border-t border-white/6 bg-[#060B18]/65 py-24 sm:py-32"
      >
        <div className="bg-grid-fine pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#795CFF]/12 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Core Services"
              title="Technology Services Built"
              highlight="Around Your Business."
              description="From foundational software engineering and cloud architecture to applied AI and UX design — explore capabilities engineered as one cohesive practice."
            />
            <Reveal delay={0.14} y={14}>
              <Link
                to="/services"
                className="btn-secondary-brand inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
              >
                <span>View All Services</span>
                <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
              </Link>
            </Reveal>
          </div>

          {/* 10 Service Cards in a polished asymmetric portfolio grid */}
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const accent = AccentPillClass(service.accent)
              const isSpotlight = idx === 0 || idx === 3

              return (
                <Reveal
                  key={service.slug}
                  delay={(idx % 3) * 0.06}
                  y={22}
                  className={isSpotlight ? 'lg:col-span-2' : ''}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 hover:-translate-y-1 sm:p-8"
                  >
                    {/* Subtle corner glow */}
                    <div
                      className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div className="relative">
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accent.iconBg} ${accent.iconText} transition-transform duration-300 group-hover:scale-105`}
                        >
                          <IconResolver name={service.iconName} className="h-5.5 w-5.5" />
                        </span>
                        <div className="flex items-center gap-2.5">
                          <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] font-medium text-[#9BA8C7]">
                            {service.category}
                          </span>
                          <span className="font-display text-xs font-semibold text-[#9BA8C7]/60">
                            {service.number}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF] sm:text-[1.35rem]">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9BA8C7]">
                        {service.description}
                      </p>

                      {isSpotlight && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.capabilities.slice(0, 3).map((cap) => (
                            <span
                              key={cap.title}
                              className="rounded-full border border-white/10 bg-[#080D1B]/65 px-3 py-1 text-[11.5px] text-[#F5F7FF]/80"
                            >
                              {cap.title}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="relative mt-7 flex items-center justify-between border-t border-white/8 pt-4">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D4FF] transition-colors group-hover:text-[#F5F7FF]">
                        Explore Service
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#9BA8C7]/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D4FF]" />
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          WHY QUBOIDTECH — SPLIT ARCHITECTURAL SECTION
      ================================================================ */}
      <section className="relative overflow-hidden border-t border-white/6 py-24 sm:py-32">
        <div className="pointer-events-none absolute top-12 right-0 h-80 w-80 rounded-full bg-[#00D4FF]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Visual */}
            <Reveal className="lg:col-span-5" y={26}>
              <ArchitecturalSplitVisual />
            </Reveal>

            {/* Right Differentiators */}
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Why QuboidTech"
                title="Your Technology Partner,"
                highlight="From Vision to Execution."
                description="We blend consulting clarity with disciplined software engineering — acting as an invested partner across every stage of your product and systems lifecycle."
              />

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {whyQuboidTech.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.06} y={18}>
                    <div className="glass-card group h-full rounded-2xl p-5">
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/25 bg-[#087CFF]/12 text-[#00D4FF] transition-transform duration-300 group-hover:scale-105">
                          <IconResolver name={item.iconName} className="h-4.5 w-4.5" />
                        </span>
                        <div>
                          <h3 className="font-display text-[15px] font-semibold text-[#F5F7FF]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#9BA8C7]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SOLUTIONS SECTION — INTERACTIVE MASTER/DETAIL
      ================================================================ */}
      <section
        id="solutions"
        className="relative overflow-hidden border-t border-white/6 bg-[#060B18]/65 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute top-0 left-1/3 h-72 w-96 rounded-full bg-[#087CFF]/12 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Business Solutions"
              title="Solving Business Challenges"
              highlight="Through Technology."
              description="Select a solution area below to explore the business challenge, our engineering approach, and the core capabilities we bring together."
            />
            <Reveal delay={0.12} y={14}>
              <Link
                to="/solutions"
                className="btn-secondary-brand inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
              >
                <span>Deep-Dive Solutions</span>
                <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
              </Link>
            </Reveal>
          </div>

          <SolutionsInteractive compact />
        </div>
      </section>

      {/* ================================================================
          INDUSTRIES WE SERVE
      ================================================================ */}
      <section
        id="industries"
        className="relative overflow-hidden border-t border-white/6 py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#795CFF]/12 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Industries"
              title="Built for Diverse"
              highlight="Operational Landscapes."
              description="Domain-aware engineering tailored to the workflows, reliability needs, and digital priorities across modern industries."
            />
            <Reveal delay={0.12} y={14}>
              <Link
                to="/industries"
                className="btn-secondary-brand inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
              >
                <span>Explore Industries</span>
                <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, idx) => {
              const accent = AccentPillClass(industry.accent)
              return (
                <Reveal key={industry.id} delay={(idx % 4) * 0.06} y={20}>
                  <Link
                    to={`/industries#${industry.id}`}
                    className="glass-card group flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.iconBg} ${accent.iconText}`}
                        >
                          <IconResolver name={industry.iconName} className="h-4.5 w-4.5" />
                        </span>
                        <span className="font-display text-xs font-semibold text-[#9BA8C7]/60">
                          {industry.number}
                        </span>
                      </div>

                      <div className="mt-5 h-16 overflow-hidden rounded-xl border border-white/6 bg-[#080D1B]/65 px-2 py-1">
                        <IndustryMotif motif={industry.motif} accent={industry.accent} />
                      </div>

                      <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF]">
                        {industry.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">
                        {industry.tagline}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D4FF]/90 transition-colors group-hover:text-[#F5F7FF]">
                      View focus areas
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          OUR APPROACH / WORKFLOW TIMELINE
      ================================================================ */}
      <section className="relative overflow-hidden border-t border-white/6 bg-[#060B18]/65 py-24 sm:py-32">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Our Approach"
            title="From First Conversation to"
            highlight="Lasting Impact."
            description="A transparent, iterative six-stage methodology designed to maintain clarity, technical rigor, and momentum from discovery through continuous evolution."
            align="center"
            className="mb-16"
          />
          <WorkflowTimeline />
        </div>
      </section>

      {/* ================================================================
          FEATURED TECHNOLOGY ECOSYSTEM
      ================================================================ */}
      <section className="relative overflow-hidden border-t border-white/6 py-24 sm:py-32">
        <div className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full bg-[#087CFF]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Technology Ecosystem"
            title="Built With"
            highlight="Modern Technologies."
            description="We select proven, maintainable tools across frontend, backend, data, cloud, and AI — matched thoughtfully to your team and long-term roadmap."
            className="mb-12"
          />
          <TechEcosystemSection />
        </div>
      </section>

      {/* ================================================================
          FINAL CTA
      ================================================================ */}
      <FinalCta />
    </>
  )
}
