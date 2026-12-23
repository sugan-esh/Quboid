import { Link } from 'react-router-dom'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../data/site'
import { QuboidLogo } from './QuboidLogo'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Industries', to: '/industries' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
]

const footerServices = [
  { label: 'Software Development', to: '/services/custom-software-development' },
  { label: 'AI Solutions', to: '/services/ai-and-machine-learning' },
  { label: 'Cloud Consulting', to: '/services/cloud-and-devops-consulting' },
  { label: 'Digital Transformation', to: '/services/it-strategy-and-digital-transformation' },
]

export function Footer() {
  const socials = [
    {
      label: 'LinkedIn',
      href: siteConfig.contact.linkedin,
      icon: LinkedInIcon,
    },
    {
      label: 'GitHub',
      href: siteConfig.contact.github,
      icon: GitHubIcon,
    },
    {
      label: 'Instagram',
      href: siteConfig.contact.instagram,
      icon: InstagramIcon,
    },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#060A16]">
      {/* Ambient edge lighting */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#00D4FF]/45 to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-[#087CFF]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 -bottom-32 h-72 w-72 rounded-full bg-[#795CFF]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="group inline-flex" aria-label="QuboidTech home">
              <QuboidLogo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9BA8C7]">
              {siteConfig.description}
            </p>
            <p className="mt-4 font-display text-sm font-medium text-[#00D4FF]">
              {siteConfig.tagline}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ label, href, icon: Icon }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`QuboidTech on ${label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#9BA8C7] transition hover:border-[#00D4FF]/45 hover:bg-[#00D4FF]/10 hover:text-[#F5F7FF]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    key={label}
                    to="/contact#channels"
                    title={`${label} link placeholder — configure VITE_SOCIAL_${label.toUpperCase()}`}
                    aria-label={`${label} (coming soon — view contact channels)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] text-[#9BA8C7]/80 transition hover:border-[#00D4FF]/40 hover:bg-[#00D4FF]/10 hover:text-[#F5F7FF]"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F7FF]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#9BA8C7] transition-colors hover:text-[#00D4FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F7FF]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {footerServices.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.to}
                    className="text-sm text-[#9BA8C7] transition-colors hover:text-[#00D4FF]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#00D4FF] transition hover:text-[#F5F7FF]"
                >
                  All 10 Services
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Start a Conversation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F7FF]">
              Connect
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-[#9BA8C7]">
              Planning a digital initiative or modernization effort?
            </p>
            <Link
              to="/contact#enquiry-form"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-4 py-2 text-xs font-semibold text-[#00D4FF] transition hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/18 hover:text-[#F5F7FF]"
            >
              Start a Conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9BA8C7]/85">{siteConfig.copyright}</p>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#9BA8C7]/85">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#F5F7FF]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#F5F7FF]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
