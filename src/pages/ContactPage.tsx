import { useState, type FormEvent } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { LinkedInIcon } from '../components/SocialIcons'
import { siteConfig } from '../data/site'
import { PageHero } from '../components/PageHero'
import { SeoHead } from '../components/SeoHead'
import { Reveal } from '../components/MotionPrimitives'

interface FormDataState {
  fullName: string
  email: string
  company: string
  description: string
}

type FormErrors = Partial<Record<keyof FormDataState, string>>

const initialFormState: FormDataState = {
  fullName: '',
  email: '',
  company: '',
  description: '',
}

function validateForm(data: FormDataState): FormErrors {
  const errors: FormErrors = {}

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!data.email.trim()) {
    errors.email = 'Please enter your business email address.'
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!data.company.trim()) {
    errors.company = 'Please enter your company or organization name.'
  }

  if (!data.description.trim() || data.description.trim().length < 20) {
    errors.description = 'Please share a brief project summary (at least 20 characters).'
  }

  return errors
}

export function ContactPage() {
  const [formData, setFormData] = useState<FormDataState>(initialFormState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'preview' | 'error'>(
    'idle',
  )
  const [serverMessage, setServerMessage] = useState<string>('')

  const handleChange = (field: keyof FormDataState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status === 'error') {
      setStatus('idle')
      setServerMessage('')
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('error')
      setServerMessage('Please review the highlighted fields before submitting.')
      return
    }

    setErrors({})
    setStatus('submitting')
    setServerMessage('')

    const endpoint = siteConfig.contact.apiUrl

    // Integration-ready mode when backend URL is not yet configured
    if (!endpoint) {
      await new Promise((resolve) => window.setTimeout(resolve, 650))
      setStatus('preview')
      setServerMessage(
        'Your enquiry passed validation! Because no backend API endpoint is configured yet, no email or external request was sent. Set VITE_CONTACT_API_URL in your environment to activate live submissions.',
      )
      return
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString(),
          source: 'quboidtech-website',
        }),
      })

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`)
      }

      setStatus('success')
      setServerMessage(
        'Thank you for reaching out to QuboidTech. Your enquiry has been submitted successfully.',
      )
      setFormData(initialFormState)
    } catch {
      setStatus('error')
      setServerMessage(
        'We could not submit your enquiry right now. Please try again shortly or reach out once direct contact channels are configured.',
      )
    }
  }

  const contactChannels = [
    {
      label: 'Business Email',
      value: siteConfig.contact.email || 'Placeholder — set VITE_CONTACT_EMAIL',
      href: siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : undefined,
      isPlaceholder: !siteConfig.contact.email,
      icon: Mail,
    },
    {
      label: 'Phone Number',
      value: siteConfig.contact.phone || 'Placeholder — set VITE_CONTACT_PHONE',
      href: siteConfig.contact.phone ? `tel:${siteConfig.contact.phone}` : undefined,
      isPlaceholder: !siteConfig.contact.phone,
      icon: Phone,
    },
    {
      label: 'Office Address',
      value: siteConfig.contact.address || 'Placeholder — set VITE_CONTACT_ADDRESS',
      href: undefined,
      isPlaceholder: !siteConfig.contact.address,
      icon: MapPin,
    },
    {
      label: 'LinkedIn',
      value: siteConfig.contact.linkedin || 'Placeholder — set VITE_SOCIAL_LINKEDIN',
      href: siteConfig.contact.linkedin || undefined,
      isPlaceholder: !siteConfig.contact.linkedin,
      icon: LinkedInIcon,
    },
  ]

  const inputBase =
    'mt-2 w-full rounded-xl border bg-[#080D1B]/80 px-4 py-3 text-sm text-[#F5F7FF] placeholder-[#6E7EA3] transition outline-none focus:border-[#00D4FF] focus:ring-2 focus:ring-[#00D4FF]/20'

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Start a conversation with QuboidTech about custom software development, IT consulting, AI & machine learning, cloud architecture, or digital transformation."
      />

      <PageHero
        eyebrow="Start a Conversation"
        title="Let's Discuss"
        highlight="Your Next Initiative."
        description="Share your goals, current challenges, or project concept. We'll review your requirements carefully to outline a clear path forward."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Enquiry Form */}
            <Reveal className="lg:col-span-7">
              <div
                id="enquiry-form"
                className="glass-panel scroll-mt-28 rounded-3xl p-6 sm:p-9 lg:p-10"
              >
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F7FF]">
                    Project Enquiry
                  </h2>
                  <p className="mt-1.5 text-sm text-[#9BA8C7]">
                    Fields marked with <span className="text-[#00D4FF]">*</span> are required.
                  </p>
                </div>

                {/* Status Alert */}
                {status === 'success' && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/12 p-4 text-sm text-emerald-100"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="font-semibold">Enquiry Submitted</p>
                      <p className="mt-1 text-emerald-100/85">{serverMessage}</p>
                    </div>
                  </div>
                )}

                {status === 'preview' && (
                  <div
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-[#00D4FF]/35 bg-[#087CFF]/12 p-4 text-sm text-[#F5F7FF]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D4FF]" />
                    <div>
                      <p className="font-semibold">Validation Successful (Preview Mode)</p>
                      <p className="mt-1 text-[#9BA8C7]">{serverMessage}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData(initialFormState)
                          setStatus('idle')
                          setServerMessage('')
                        }}
                        className="mt-3 text-xs font-semibold text-[#00D4FF] underline-offset-4 hover:underline"
                      >
                        Reset form
                      </button>
                    </div>
                  </div>
                )}

                {status === 'error' && serverMessage && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-500/12 p-4 text-sm text-rose-100"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <div>
                      <p className="font-semibold">Please Check Your Enquiry</p>
                      <p className="mt-1 text-rose-100/85">{serverMessage}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold tracking-wide text-[#F5F7FF]">
                        Full Name <span className="text-[#00D4FF]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`${inputBase} ${errors.fullName ? 'border-rose-400/60' : 'border-white/12'}`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold tracking-wide text-[#F5F7FF]">
                        Business Email <span className="text-[#00D4FF]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputBase} ${errors.email ? 'border-rose-400/60' : 'border-white/12'}`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs font-semibold tracking-wide text-[#F5F7FF]">
                      Company Name <span className="text-[#00D4FF]">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Your organization"
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      aria-invalid={Boolean(errors.company)}
                      className={`${inputBase} ${errors.company ? 'border-rose-400/60' : 'border-white/12'}`}
                    />
                    {errors.company && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.company}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-xs font-semibold tracking-wide text-[#F5F7FF]">
                      Project Description <span className="text-[#00D4FF]">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      placeholder="Briefly describe your goals, timeline, existing systems, or the challenge you want to address..."
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      aria-invalid={Boolean(errors.description)}
                      className={`${inputBase} resize-y ${errors.description ? 'border-rose-400/60' : 'border-white/12'}`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.description}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Validating &amp; Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </Reveal>

            {/* Right: Contact Placeholders & Backend Integration Docs */}
            <aside id="channels" className="space-y-6 scroll-mt-28 lg:col-span-5">
              <Reveal delay={0.08} className="glass-panel rounded-3xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-[#F5F7FF]">
                  Direct Contact Channels
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9BA8C7]">
                  Replace these placeholders with verified QuboidTech contact details via environment
                  variables before publishing to production.
                </p>

                <div className="mt-6 space-y-4">
                  {contactChannels.map(({ label, value, href, isPlaceholder, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-start gap-4 rounded-2xl border border-white/8 bg-[#080D1B]/65 p-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/28 bg-[#087CFF]/12 text-[#00D4FF]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9BA8C7]/80">
                          {label}
                        </div>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith('http') ? '_blank' : undefined}
                            rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                            className="mt-1 block break-words text-sm font-medium text-[#F5F7FF] transition hover:text-[#00D4FF]"
                          >
                            {value}
                          </a>
                        ) : (
                          <p
                            className={`mt-1 break-words text-sm ${
                              isPlaceholder ? 'italic text-[#9BA8C7]/75' : 'text-[#F5F7FF]'
                            }`}
                          >
                            {value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
