import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Layout } from './components/Layout'
import { QuboidMark } from './components/QuboidLogo'
import { HomePage } from './pages/HomePage'

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((mod) => ({ default: mod.ServicesPage })),
)
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((mod) => ({ default: mod.ServiceDetailPage })),
)
const SolutionsPage = lazy(() =>
  import('./pages/SolutionsPage').then((mod) => ({ default: mod.SolutionsPage })),
)
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPage').then((mod) => ({ default: mod.IndustriesPage })),
)
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage })),
)
const InsightsPage = lazy(() =>
  import('./pages/InsightsPage').then((mod) => ({ default: mod.InsightsPage })),
)
const InsightDetailPage = lazy(() =>
  import('./pages/InsightDetailPage').then((mod) => ({ default: mod.InsightDetailPage })),
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((mod) => ({ default: mod.ContactPage })),
)
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((mod) => ({ default: mod.PrivacyPolicyPage })),
)
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((mod) => ({ default: mod.TermsPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
)

function RouteLoadingFallback() {
  return (
    <div
      className="flex min-h-[70svh] flex-col items-center justify-center gap-4 px-5"
      role="status"
      aria-live="polite"
    >
      <div className="relative">
        <div className="absolute inset-0 animate-ping rounded-full bg-[#00D4FF]/20" />
        <QuboidMark className="relative h-12 w-12" glow />
      </div>
      <span className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-[#9BA8C7]">
        Loading
      </span>
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/:slug" element={<InsightDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  )
}
