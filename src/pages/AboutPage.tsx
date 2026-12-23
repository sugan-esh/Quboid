import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { siteConfig, valuePropositions, whyQuboidTech } from '../data/site'
import { PageHero } from '../components/PageHero'
import { ArchitecturalSplitVisual } from '../components/ArchitecturalSplitVisual'
import { WorkflowTimeline } from '../components/WorkflowTimeline'
import { IconResolver } from '../components/IconResolver'
import { FinalCta } from '../components/FinalCta'
import { SeoHead } from '../components/SeoHead'
import { Reveal, SectionHeader } from '../components/MotionPrimitives'
import { AccentPillClass } from '../lib/theme'

const brandTraits = [
  {
    title: 'Innovative',
    detail: 'Curious about emerging capabilities while grounded in what genuinely serves the business.',
  },
  {
    title: 'Intelligent',
    detail: 'Systems designed with architectural clarity, sound trade-offs, and maintainable structure.',
  },
  {
    title: 'Professional',
    detail: 'Predictable communication, thoughtful documentation, and respect for operational timelines.',
  },
  {
    title: 'Trustworthy',
    detail: 'Candid recommendations over hype — transparent about scope, risks, and long-term ownership.',
  },
  {
    title: 'Futuristic',
    detail: 'Building resilient digital foundations ready to evolve with cloud, data, and AI advancements.',
  },
  {
    title: 'Enterprise-ready',
    detail: 'Security awareness, modularity, testing discipline, and scalability baked in from day one.',
  },
]

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About QuboidTech"
        description="Learn how QuboidTech combines strategic technology consulting with disciplined software engineering to help businesses turn complex ideas into scalable digital solutions."
      />

      <PageHero
        eyebrow="About QuboidTech"
        title="Engineering Ideas."
        highlight="Empowering Businesses."
        description="QuboidTech is an IT services, software development, and technology consulting company built around one conviction: technology should simplify complexity and move organizations forward."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/services"
            className="btn-primary-brand inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact#enquiry-form"
            className="btn-secondary-brand inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
          >
            <span>Start a Conversation</span>
          </Link>
        </div>
      </PageHero>

      {/* Positioning Split */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#00D4FF]">
                Our Positioning
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#F5F7FF] sm:text-4xl">
                Where Strategic Consulting Meets Hands-On Engineering.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#9BA8C7]">
                Too often, organizations are forced to choose between high-level advisory that stops
                at slide decks and implementation shops that build without questioning the underlying
                business problem.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#9BA8C7]">
                QuboidTech bridges that gap. We help startups, growing businesses, and enterprises
                connect ideas directly to clean architecture, intuitive design, and resilient
                production software.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-5">
                  <p className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#00D4FF]">
                    Mission
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F7FF]/90">
                    Translate complex business challenges into dependable, scalable technology that
                    creates lasting operational value.
                  </p>
                </div>
                <div className="glass-card rounded-2xl p-5">
                  <p className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#A694FF]">
                    Vision
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F7FF]/90">
                    Become a trusted long-term engineering partner known for clarity, craft, and
                    thoughtful innovation.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <ArchitecturalSplitVisual />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="border-t border-white/6 bg-[#060B18]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="How We Think"
            title="Four Pillars Behind"
            highlight="Every Engagement."
            className="mb-12"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {valuePropositions.map((item, idx) => {
              const accent = AccentPillClass(item.accent)
              return (
                <Reveal key={item.number} delay={idx * 0.06} y={18}>
                  <div className="glass-card flex h-full flex-col rounded-3xl p-6">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.iconBg} ${accent.iconText}`}
                    >
                      <IconResolver name={item.iconName} className="h-5 w-5" />
                    </span>
                    <span className="mt-5 font-display text-xs font-semibold text-[#9BA8C7]/60">
                      {item.number}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F7FF]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Brand Personality & Principles */}
      <section className="border-t border-white/6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Brand Character"
            title="Principles That Shape"
            highlight={siteConfig.name}
            description={siteConfig.secondaryTagline}
            className="mb-12"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brandTraits.map((trait, idx) => (
              <Reveal key={trait.title} delay={(idx % 3) * 0.05} y={16}>
                <div className="glass-card h-full rounded-2xl p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
                    <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                      {trait.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#9BA8C7]">{trait.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyQuboidTech.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 3) * 0.05} y={16}>
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/8 bg-[#0C1429]/50 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#087CFF]/28 bg-[#087CFF]/12 text-[#00D4FF]">
                    <IconResolver name={item.iconName} className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-semibold text-[#F5F7FF]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#9BA8C7]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/6 bg-[#060B18]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Our Process"
            title="From First Conversation to"
            highlight="Lasting Impact."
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
