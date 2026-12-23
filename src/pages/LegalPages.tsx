import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { SeoHead } from '../components/SeoHead'

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy template for QuboidTech outlining how enquiry information is handled."
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Template policy notice for QuboidTech. Have legal counsel review and customize this page before launching publicly."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="glass-panel space-y-8 rounded-3xl p-7 text-sm leading-relaxed text-[#9BA8C7] sm:p-10 sm:text-base">
            <div className="rounded-2xl border border-[#00D4FF]/25 bg-[#087CFF]/10 p-4 text-sm text-[#F5F7FF]">
              Placeholder notice: This draft outlines common sections for a technology consulting
              website and does not constitute legal advice. Replace with your finalized policy.
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                1. Information Collected
              </h2>
              <p className="mt-2">
                When visitors submit a business enquiry, QuboidTech may collect details voluntarily
                provided in the form — such as name, business email, company name, and project
                description.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                2. How Information Is Used
              </h2>
              <p className="mt-2">
                Enquiry information is used solely to review project requests, respond to business
                communications, and evaluate potential technology consulting engagements.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                3. Data Security &amp; Retention
              </h2>
              <p className="mt-2">
                Reasonable technical and organizational measures should be documented here once your
                enquiry backend, hosting provider, and retention schedule are finalized.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                4. Contact Regarding Privacy
              </h2>
              <p className="mt-2">
                Configure your verified privacy contact address and direct visitors through the{' '}
                <Link to="/contact" className="text-[#00D4FF] underline-offset-4 hover:underline">
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions"
        description="Terms and Conditions template for the QuboidTech website."
      />

      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Template terms governing use of the QuboidTech website. Review and finalize with legal counsel before production release."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="glass-panel space-y-8 rounded-3xl p-7 text-sm leading-relaxed text-[#9BA8C7] sm:p-10 sm:text-base">
            <div className="rounded-2xl border border-[#00D4FF]/25 bg-[#087CFF]/10 p-4 text-sm text-[#F5F7FF]">
              Placeholder notice: Customize jurisdiction, governing law, intellectual property, and
              engagement terms to match your registered business entity.
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                1. Informational Purpose
              </h2>
              <p className="mt-2">
                Content presented on this website describes QuboidTech&apos;s general technology
                services, capabilities, and engineering perspectives and does not constitute a
                binding service agreement or warranty.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                2. Intellectual Property
              </h2>
              <p className="mt-2">
                The QuboidTech name, geometric Q mark, visual identity, copy, and original UI
                elements remain the property of QuboidTech unless otherwise noted.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                3. Project Engagements
              </h2>
              <p className="mt-2">
                Formal consulting and software development engagements are governed exclusively by
                separate written statements of work or master services agreements signed by both
                parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">4. Updates</h2>
              <p className="mt-2">
                These terms may be updated as services and offerings evolve. Questions can be
                directed via the{' '}
                <Link to="/contact" className="text-[#00D4FF] underline-offset-4 hover:underline">
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
