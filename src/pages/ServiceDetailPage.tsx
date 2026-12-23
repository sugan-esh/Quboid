import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react'
import { getServiceBySlug, services } from '../data/services'
import { PageHero } from '../components/PageHero'
import { IconResolver } from '../components/IconResolver'
import { FinalCta } from '../components/FinalCta'
import { SeoHead } from '../components/SeoHead'
import { Reveal } from '../components/MotionPrimitives'
import { AccentPillClass } from '../lib/theme'
import { NotFoundPage } from './NotFoundPage'

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = slug ? getServiceBySlug(slug) : undefined

  if (!service) {
    return <NotFoundPage />
  }

  const accent = AccentPillClass(service.accent)
  const relatedServices = services
    .filter((item) => item.slug !== service.slug)
    .sort((a, b) => Number(b.category === service.category) - Number(a.category === service.category))
    .slice(0, 3)

  return (
    <>
      <SeoHead
        title={service.title}
        description={`${service.title} by QuboidTech — ${service.description}`}
      />

      <PageHero
        eyebrow={`${service.number} · ${service.category}`}
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.shortTitle },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/contact#enquiry-form"
            className="btn-primary-brand inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
          >
            <span>Discuss {service.shortTitle}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/services"
            className="btn-secondary-brand inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Services</span>
          </Link>
        </div>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Main Content */}
            <div className="space-y-12 lg:col-span-8">
              <Reveal>
                <div className="glass-panel rounded-3xl p-7 sm:p-9">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.iconBg} ${accent.iconText}`}
                    >
                      <IconResolver name={service.iconName} className="h-5 w-5" />
                    </span>
                    <h2 className="font-display text-2xl font-semibold text-[#F5F7FF]">
                      Overview
                    </h2>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-[#9BA8C7]">
                    {service.overview}
                  </p>
                </div>
              </Reveal>

              {/* Key Capabilities */}
              <Reveal>
                <h2 className="font-display text-2xl font-semibold text-[#F5F7FF] sm:text-3xl">
                  Key Capabilities
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.capabilities.map((cap, idx) => (
                    <div key={cap.title} className="glass-card rounded-2xl p-6">
                      <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#00D4FF]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#F5F7FF]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">{cap.detail}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Business Challenges Addressed */}
              <Reveal>
                <div className="glass-panel rounded-3xl p-7 sm:p-9">
                  <h2 className="font-display text-2xl font-semibold text-[#F5F7FF]">
                    Challenges We Help Solve
                  </h2>
                  <ul className="mt-6 space-y-4">
                    {service.challenges.map((challenge) => (
                      <li key={challenge} className="flex items-start gap-3 text-sm leading-relaxed text-[#9BA8C7] sm:text-base">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D4FF]" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="lg:sticky lg:top-28 lg:space-y-6">
                <Reveal className="glass-panel rounded-3xl p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 text-[#00D4FF]">
                    <Layers className="h-4.5 w-4.5" />
                    <h3 className="font-display text-xs font-semibold tracking-[0.18em] uppercase">
                      Typical Deliverables
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 border-b border-white/6 pb-3 text-sm text-[#F5F7FF]/90 last:border-b-0 last:pb-0"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.08} className="glass-panel rounded-3xl p-6 sm:p-7">
                  <h3 className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#9BA8C7]">
                    Relevant Technologies
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/12 bg-[#080D1B]/75 px-3 py-1 text-xs font-medium text-[#F5F7FF]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.14} className="rounded-3xl border border-[#00D4FF]/28 bg-gradient-to-br from-[#0E2046] to-[#121636] p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FF]">
                    Planning a {service.shortTitle} Initiative?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">
                    Share your goals and current context — we&apos;ll help shape a practical engineering approach.
                  </p>
                  <Link
                    to="/contact#enquiry-form"
                    className="btn-primary-brand mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm"
                  >
                    <span>Start a Conversation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-white/6 bg-[#060B18]/65 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-semibold text-[#F5F7FF] sm:text-3xl">
            Related Services
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {relatedServices.map((item) => {
              const itemAccent = AccentPillClass(item.accent)
              return (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="glass-card group flex h-full flex-col justify-between rounded-3xl p-6 hover:-translate-y-1"
                >
                  <div>
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${itemAccent.iconBg} ${itemAccent.iconText}`}
                    >
                      <IconResolver name={item.iconName} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF]">
                    Explore Service
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  )
}
