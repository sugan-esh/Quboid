import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { industries } from '../data/industries'
import { PageHero } from '../components/PageHero'
import { IndustryMotif } from '../components/IndustryMotif'
import { IconResolver } from '../components/IconResolver'
import { FinalCta } from '../components/FinalCta'
import { SeoHead } from '../components/SeoHead'
import { Reveal } from '../components/MotionPrimitives'
import { AccentPillClass } from '../lib/theme'

export function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries We Serve"
        description="Explore the industry domains QuboidTech is equipped to support — from healthcare, education, and financial services to retail, manufacturing, logistics, real estate, and emerging startups."
      />

      <PageHero
        eyebrow="Industries We Serve"
        title="Engineering Tailored to"
        highlight="Industry Realities."
        description="Each sector brings unique operational workflows, data requirements, and user expectations. Below are the domains and capability focus areas our practice is designed to support."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
      >
        <div className="flex flex-wrap gap-2">
          {industries.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#9BA8C7] transition hover:border-[#00D4FF]/45 hover:text-[#F5F7FF]"
            >
              {ind.name}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          {industries.map((industry, idx) => {
            const accent = AccentPillClass(industry.accent)
            return (
              <Reveal key={industry.id} delay={(idx % 2) * 0.05} y={20}>
                <article
                  id={industry.id}
                  className="glass-card group grid scroll-mt-28 gap-8 rounded-3xl p-7 sm:p-9 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.iconBg} ${accent.iconText}`}
                      >
                        <IconResolver name={industry.iconName} className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#9BA8C7]/60">
                        {industry.number}
                      </span>
                    </div>

                    <div className="mt-5 h-24 overflow-hidden rounded-2xl border border-white/8 bg-[#080D1B]/75 px-4 py-2">
                      <IndustryMotif motif={industry.motif} accent={industry.accent} />
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#00D4FF]">
                      {industry.tagline}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F7FF] sm:text-3xl">
                      {industry.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#9BA8C7] sm:text-base">
                      {industry.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {industry.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2.5 text-sm text-[#F5F7FF]/88"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <Link
                        to="/contact#enquiry-form"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] transition hover:text-[#F5F7FF]"
                      >
                        Discuss a {industry.name.toLowerCase()} project
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}

          <p className="pt-4 text-xs text-[#9BA8C7]/75">
            Note: Industry descriptions reflect QuboidTech&apos;s technical capabilities and domain focus areas rather than claims of specific client engagements.
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
