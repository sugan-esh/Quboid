import { PageHero } from '../components/PageHero'
import { SolutionsInteractive } from '../components/SolutionsInteractive'
import { TechEcosystemSection } from '../components/TechEcosystemSection'
import { FinalCta } from '../components/FinalCta'
import { SeoHead } from '../components/SeoHead'
import { SectionHeader } from '../components/MotionPrimitives'

export function SolutionsPage() {
  return (
    <>
      <SeoHead
        title="Solutions"
        description="Discover how QuboidTech solves core business challenges through process automation, enterprise modernization, digital product engineering, legacy transformation, intelligent applications, and architecture consulting."
      />

      <PageHero
        eyebrow="Business Solutions"
        title="Solving Business Challenges"
        highlight="Through Technology."
        description="We combine strategic consulting, system architecture, and full-stack engineering to resolve high-impact operational and product challenges."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]}
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SolutionsInteractive />
        </div>
      </section>

      <section className="border-t border-white/6 bg-[#060B18]/65 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Technology Foundation"
            title="Powered by a Modern,"
            highlight="Maintainable Stack."
            description="Every solution architecture is matched carefully to workload needs, team maintainability, and long-term flexibility."
            className="mb-12"
          />
          <TechEcosystemSection />
        </div>
      </section>

      <FinalCta />
    </>
  )
}
