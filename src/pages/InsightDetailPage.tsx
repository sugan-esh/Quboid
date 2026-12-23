import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react'
import { getInsightBySlug, insights } from '../data/insights'
import { PageHero } from '../components/PageHero'
import { FinalCta } from '../components/FinalCta'
import { SeoHead } from '../components/SeoHead'
import { Reveal } from '../components/MotionPrimitives'
import { NotFoundPage } from './NotFoundPage'

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getInsightBySlug(slug) : undefined

  if (!article) {
    return <NotFoundPage />
  }

  const related = insights.filter((item) => item.slug !== article.slug).slice(0, 2)

  return (
    <>
      <SeoHead title={article.title} description={article.excerpt} />

      <PageHero
        eyebrow={`${article.category} · ${article.dateLabel}`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Insights', to: '/insights' },
          { label: article.category },
        ]}
      >
        <div className="flex flex-wrap items-center gap-4 text-sm text-[#9BA8C7]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#00D4FF]" />
            {article.readTime}
          </span>
          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 font-medium text-[#00D4FF] transition hover:text-[#F5F7FF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>
        </div>
      </PageHero>

      <article className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <div className="glass-panel mb-12 rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#00D4FF]">
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F7FF]/90 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#00D4FF]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="space-y-10">
            {article.sections.map((section) => (
              <Reveal key={section.heading}>
                <section>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F7FF] sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph, index) => (
                      <p key={index} className="text-base leading-[1.8] text-[#9BA8C7]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 border-t border-white/10 pt-10">
            <h3 className="font-display text-xl font-semibold text-[#F5F7FF]">More Perspectives</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/insights/${item.slug}`}
                  className="glass-card group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#00D4FF]">{item.category}</span>
                    <h4 className="mt-2 font-display text-lg font-semibold leading-snug text-[#F5F7FF] transition-colors group-hover:text-[#00D4FF]">
                      {item.title}
                    </h4>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF]">
                    Read Article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FinalCta />
    </>
  )
}
