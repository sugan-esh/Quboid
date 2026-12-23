import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { QuboidMark } from '../components/QuboidLogo'
import { SeoHead } from '../components/SeoHead'

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on QuboidTech."
      />

      <section className="relative flex min-h-[82svh] items-center justify-center overflow-hidden px-5 pt-24 pb-20 text-center sm:px-8">
        <div className="bg-grid-architectural grid-mask-radial pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-12">
          <QuboidMark className="h-[360px] w-[360px]" glow />
        </div>

        <div className="relative max-w-lg">
          <p className="font-display text-sm font-semibold tracking-[0.25em] uppercase text-[#00D4FF]">
            Error 404
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#F5F7FF] sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9BA8C7]">
            The route you navigated to doesn&apos;t exist or may have moved. Head back to explore
            QuboidTech&apos;s services and solutions.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="btn-primary-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/services"
              className="btn-secondary-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium sm:w-auto"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
