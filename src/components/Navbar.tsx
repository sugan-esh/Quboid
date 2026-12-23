import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { navLinks } from '../data/site'
import { services } from '../data/services'
import { QuboidLogo } from './QuboidLogo'
import { IconResolver } from './IconResolver'
import { AccentPillClass, EASE_PREMIUM } from '../lib/theme'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [dropdownPath, setDropdownPath] = useState<string | null>(null)
  const [mobilePath, setMobilePath] = useState<string | null>(null)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  const dropdownOpen = dropdownPath === location.pathname
  const mobileOpen = mobilePath === location.pathname
  const setDropdownOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setDropdownPath((current) => {
      const resolved = typeof next === 'function' ? next(current === location.pathname) : next
      return resolved ? location.pathname : null
    })
  }
  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobilePath((current) => {
      const resolved = typeof next === 'function' ? next(current === location.pathname) : next
      return resolved ? location.pathname : null
    })
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownPath(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownPath(null)
        setMobilePath(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isServicesActive = location.pathname.startsWith('/services')

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#9BA8C7]/14 bg-[#080D1B]/82 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          className="group inline-flex items-center focus-visible:rounded-lg"
          aria-label="QuboidTech home"
        >
          <QuboidLogo />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            if ('hasDropdown' in item && item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    className={`group inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isServicesActive || dropdownOpen
                        ? 'text-[#F5F7FF]'
                        : 'text-[#9BA8C7] hover:text-[#F5F7FF]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-250 ${
                        dropdownOpen ? 'rotate-180 text-[#00D4FF]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                        className="absolute top-full left-1/2 mt-3 w-[680px] -translate-x-1/2 pt-1"
                      >
                        <div className="overflow-hidden rounded-2xl border border-[#9BA8C7]/18 bg-[#0A1124]/95 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
                          <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
                            <div>
                              <p className="font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#00D4FF]">
                                Capabilities & Services
                              </p>
                              <p className="mt-0.5 text-xs text-[#9BA8C7]">
                                End-to-end engineering and consulting services tailored to your goals.
                              </p>
                            </div>
                            <Link
                              to="/services"
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1.5 text-xs font-semibold text-[#00D4FF] transition hover:bg-[#00D4FF]/18"
                            >
                              View All
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5 p-3">
                            {services.map((service) => {
                              const accent = AccentPillClass(service.accent)
                              return (
                                <Link
                                  key={service.slug}
                                  to={`/services/${service.slug}`}
                                  className="group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.05]"
                                >
                                  <span
                                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${accent.iconBg} ${accent.iconText}`}
                                  >
                                    <IconResolver name={service.iconName} className="h-4 w-4" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block truncate font-display text-[13px] font-medium text-[#F5F7FF] transition-colors group-hover/item:text-[#00D4FF]">
                                      {service.title}
                                    </span>
                                    <span className="mt-0.5 line-clamp-1 block text-[11.5px] text-[#9BA8C7]/85">
                                      {service.category}
                                    </span>
                                  </span>
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5F7FF]'
                      : 'text-[#9BA8C7] hover:text-[#F5F7FF]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                        className="absolute right-3.5 bottom-1 left-3.5 h-[2px] rounded-full bg-gradient-to-r from-[#087CFF] to-[#00D4FF]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Right: Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="rounded-full px-4 py-2 text-sm font-medium text-[#F5F7FF]/90 transition-colors hover:bg-white/[0.06] hover:text-[#F5F7FF]"
          >
            Contact Us
          </Link>
          <Link
            to="/contact#enquiry-form"
            className="btn-primary-brand inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#F5F7FF] transition hover:border-[#00D4FF]/40 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100svh - 5rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="overflow-y-auto border-t border-white/10 bg-[#080D1B]/98 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-6" aria-label="Mobile navigation">
              {navLinks.map((item) => {
                if ('hasDropdown' in item && item.hasDropdown) {
                  return (
                    <div key={item.label} className="border-b border-white/6 py-1">
                      <div className="flex items-center justify-between">
                        <Link
                          to="/services"
                          className="flex-1 py-3 font-display text-lg font-medium text-[#F5F7FF]"
                        >
                          Services
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#9BA8C7] hover:bg-white/5 hover:text-[#F5F7FF]"
                          aria-expanded={mobileServicesOpen}
                          aria-label="Toggle services submenu"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform ${
                              mobileServicesOpen ? 'rotate-180 text-[#00D4FF]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pb-3"
                          >
                            <div className="grid gap-1 pl-1">
                              {services.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={`/services/${service.slug}`}
                                  className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-[#9BA8C7] transition hover:bg-white/5 hover:text-[#00D4FF]"
                                >
                                  <IconResolver
                                    name={service.iconName}
                                    className="h-4 w-4 shrink-0 text-[#00D4FF]/80"
                                  />
                                  <span>{service.title}</span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }

                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `border-b border-white/6 py-4 font-display text-lg font-medium transition ${
                        isActive ? 'text-[#00D4FF]' : 'text-[#F5F7FF]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              })}

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="btn-secondary-brand inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium"
                >
                  Contact Us
                </Link>
                <Link
                  to="/contact#enquiry-form"
                  className="btn-primary-brand inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
