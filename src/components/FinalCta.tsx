import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { QuboidMark } from './QuboidLogo'
import { Reveal } from './MotionPrimitives'

interface FinalCtaProps {
  heading?: string
  description?: string
}

export function FinalCta({
  heading = "Have an Idea? Let's Engineer What's Next.",
  description = "Whether you're building something new, modernizing existing systems or exploring what's possible with technology, QuboidTech is ready to help.",
}: FinalCtaProps) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#00D4FF]/22 bg-gradient-to-br from-[#0F1E3F] via-[#0B152D] to-[#12163A] px-6 py-16 text-center shadow-[0_32px_90px_-30px_rgba(8,124,255,0.45)] sm:px-12 sm:py-24">
          {/* Architectural grid */}
          <div className="bg-grid-architectural grid-mask-radial pointer-events-none absolute inset-0 opacity-75" />

          {/* Ambient glows */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[34rem] -translate-x-1/2 rounded-full bg-[#087CFF]/28 blur-[100px]" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#795CFF]/26 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#00D4FF]/20 blur-[90px]" />

          {/* Monumental glowing geometric Q emblem in background */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-22"
            aria-hidden="true"
          >
            <QuboidMark className="h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]" glow />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <Reveal y={14}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#080D1B]/60 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#00D4FF] backdrop-blur-md">
                Think Beyond. Build Beyond.
              </span>
            </Reveal>

            <Reveal delay={0.08} y={20}>
              <h2 className="mt-6 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F7FF] sm:text-5xl">
                {heading}
              </h2>
            </Reveal>

            <Reveal delay={0.14} y={18}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#9BA8C7] sm:text-[1.0625rem]">
                {description}
              </p>
            </Reveal>

            <Reveal
              delay={0.2}
              y={16}
              className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
            >
              <Link
                to="/contact#enquiry-form"
                className="btn-primary-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm sm:w-auto"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="btn-secondary-brand inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium sm:w-auto"
              >
                Explore Our Services
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
