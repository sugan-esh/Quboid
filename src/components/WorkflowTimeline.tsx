import { motion } from 'framer-motion'
import { workflowSteps } from '../data/site'
import { IconResolver } from './IconResolver'
import { Reveal } from './MotionPrimitives'
import { EASE_PREMIUM } from '../lib/theme'

export function WorkflowTimeline() {
  return (
    <div className="relative">
      {/* Desktop horizontal animated connecting track */}
      <div
        className="pointer-events-none absolute top-[34px] right-[4%] left-[4%] hidden h-px bg-white/10 lg:block"
        aria-hidden="true"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.35, ease: EASE_PREMIUM }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#00D4FF] via-[#087CFF] to-[#795CFF] shadow-[0_0_16px_rgba(0,212,255,0.65)]"
        />
      </div>

      {/* Mobile / Tablet vertical connecting rail */}
      <div
        className="pointer-events-none absolute top-4 bottom-4 left-6 w-px bg-gradient-to-b from-[#00D4FF]/60 via-[#087CFF]/45 to-[#795CFF]/60 lg:hidden"
        aria-hidden="true"
      />

      <div className="grid gap-6 lg:grid-cols-6 lg:gap-4">
        {workflowSteps.map((step, index) => (
          <Reveal
            key={step.number}
            delay={index * 0.08}
            y={20}
            className="group relative pl-16 lg:pl-0"
          >
            {/* Node Indicator */}
            <div className="absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#0B142B] text-[#00D4FF] shadow-[0_0_24px_-6px_rgba(0,212,255,0.5)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#00D4FF] group-hover:bg-[#102044] lg:relative lg:mx-auto lg:mb-6 lg:h-[68px] lg:w-[68px] lg:rounded-full">
              <IconResolver name={step.iconName} className="h-5 w-5 lg:h-6 lg:w-6" />
              <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#00D4FF]/50 bg-[#080D1B] font-display text-[10px] font-bold text-[#F5F7FF]">
                {step.number}
              </span>
            </div>

            {/* Step Card */}
            <div className="glass-card flex h-full flex-col rounded-2xl p-5 lg:text-center">
              <h3 className="font-display text-lg font-semibold text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">{step.shortDesc}</p>
              <div className="mt-4 hidden border-t border-white/8 pt-3 lg:block">
                <p className="text-[11.5px] leading-relaxed text-[#9BA8C7]/80">
                  {step.deliverables.join(' · ')}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 lg:hidden">
                {step.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[#9BA8C7]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
