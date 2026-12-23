export const siteConfig = {
  name: 'QuboidTech',
  tagline: 'Engineering Ideas. Empowering Businesses.',
  secondaryTagline: 'Think Beyond. Build Beyond.',
  description:
    'QuboidTech helps businesses transform ideas into scalable technology solutions through engineering, innovation, and strategic consulting.',
  copyright: '© 2026 QuboidTech. All rights reserved.',
  contact: {
    email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '',
    phone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined) || '',
    address: (import.meta.env.VITE_CONTACT_ADDRESS as string | undefined) || '',
    linkedin: (import.meta.env.VITE_SOCIAL_LINKEDIN as string | undefined) || '',
    github: (import.meta.env.VITE_SOCIAL_GITHUB as string | undefined) || '',
    instagram: (import.meta.env.VITE_SOCIAL_INSTAGRAM as string | undefined) || '',
    apiUrl: (import.meta.env.VITE_CONTACT_API_URL as string | undefined) || '',
  },
} as const

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Industries', to: '/industries' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
] as const

export const valuePropositions = [
  {
    number: '01',
    title: 'Strategic Thinking',
    description:
      'Understanding business challenges before recommending technology, so every investment connects directly to measurable goals.',
    iconName: 'Compass',
    accent: 'cyan',
  },
  {
    number: '02',
    title: 'Intelligent Engineering',
    description:
      'Building scalable, maintainable, and reliable digital products engineered to perform under real-world operational demands.',
    iconName: 'Cpu',
    accent: 'blue',
  },
  {
    number: '03',
    title: 'Seamless Integration',
    description:
      'Connecting systems, platforms, APIs, and business workflows into cohesive ecosystems that eliminate operational friction.',
    iconName: 'Workflow',
    accent: 'violet',
  },
  {
    number: '04',
    title: 'Continuous Innovation',
    description:
      'Helping businesses thoughtfully adopt emerging technologies and evolve their digital capabilities over time.',
    iconName: 'Sparkles',
    accent: 'cyan',
  },
] as const

export const whyQuboidTech = [
  {
    title: 'Business-first approach',
    description:
      'We start with operational realities, customer journeys, and strategic priorities — never technology for its own sake.',
    iconName: 'Target',
  },
  {
    title: 'Tailored technology solutions',
    description:
      'Every architecture and product is shaped around your workflows, regulatory landscape, and growth trajectory.',
    iconName: 'SlidersHorizontal',
  },
  {
    title: 'Scalable architecture',
    description:
      'Clean modular foundations engineered for reliability, security, and future expansion without costly rebuilds.',
    iconName: 'Layers',
  },
  {
    title: 'Transparent collaboration',
    description:
      'Clear milestones, candid technical trade-offs, and direct communication between stakeholders and engineers.',
    iconName: 'MessageSquareCode',
  },
  {
    title: 'Quality-driven engineering',
    description:
      'Structured code reviews, automated verification, and performance discipline embedded throughout delivery.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Long-term technical partnership',
    description:
      'We stay aligned beyond launch — advising, optimizing, and extending platforms as your business evolves.',
    iconName: 'Handshake',
  },
] as const

export const workflowSteps = [
  {
    number: '01',
    title: 'Discover',
    shortDesc: 'Understand business objectives and challenges.',
    detail:
      'Stakeholder workshops, workflow analysis, and technical audits to establish clarity around goals, constraints, and opportunities.',
    deliverables: ['Discovery brief', 'Current-state map', 'Success criteria'],
    iconName: 'Search',
  },
  {
    number: '02',
    title: 'Strategize',
    shortDesc: 'Define the right technology approach.',
    detail:
      'Architecture direction, stack selection, integration mapping, and phased roadmaps designed to balance speed with longevity.',
    deliverables: ['Solution blueprint', 'Delivery roadmap', 'Risk assessment'],
    iconName: 'Compass',
  },
  {
    number: '03',
    title: 'Design',
    shortDesc: 'Create intuitive and scalable experiences.',
    detail:
      'Information architecture, interactive prototypes, design systems, and accessible interfaces aligned with user expectations.',
    deliverables: ['Wireframes & flows', 'Interactive UI system', 'Design tokens'],
    iconName: 'PenTool',
  },
  {
    number: '04',
    title: 'Engineer',
    shortDesc: 'Develop reliable technology solutions.',
    detail:
      'Iterative full-stack development, API engineering, cloud infrastructure setup, and continuous quality assurance.',
    deliverables: ['Clean codebase', 'Automated tests', 'API documentation'],
    iconName: 'Code2',
  },
  {
    number: '05',
    title: 'Deliver',
    shortDesc: 'Deploy, test and launch.',
    detail:
      'Controlled rollout, performance validation, security hardening, monitoring setup, and team handoff readiness.',
    deliverables: ['Production release', 'Observability setup', 'Launch runbook'],
    iconName: 'Rocket',
  },
  {
    number: '06',
    title: 'Evolve',
    shortDesc: 'Maintain, optimize and continuously improve.',
    detail:
      'Proactive enhancements, reliability tuning, dependency modernization, and iterative capability expansion post-launch.',
    deliverables: ['Performance tuning', 'Feature roadmap', 'Ongoing support'],
    iconName: 'RefreshCw',
  },
] as const

export interface TechCategory {
  id: string
  category: string
  summary: string
  accent: 'blue' | 'cyan' | 'violet'
  items: {
    name: string
    role: string
    glyph: string
  }[]
}

export const techEcosystem: TechCategory[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    summary: 'Responsive, accessible, and high-performance user interfaces built for modern web products.',
    accent: 'cyan',
    items: [
      { name: 'React', role: 'Component Architecture', glyph: 'Re' },
      { name: 'Next.js', role: 'Full-Stack Web Framework', glyph: 'Nx' },
      { name: 'TypeScript', role: 'Type-Safe Engineering', glyph: 'TS' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    summary: 'Resilient APIs, microservices, and enterprise business logic built for throughput and clarity.',
    accent: 'blue',
    items: [
      { name: 'Java', role: 'Enterprise Systems', glyph: 'Ja' },
      { name: 'Spring Boot', role: 'Scalable Microservices', glyph: 'SB' },
      { name: 'Node.js', role: 'Event-Driven Services', glyph: 'Nd' },
      { name: 'Python', role: 'APIs, Data & AI', glyph: 'Py' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    summary: 'Structured relational integrity, flexible document storage, and low-latency caching layers.',
    accent: 'violet',
    items: [
      { name: 'PostgreSQL', role: 'Relational Data Core', glyph: 'PG' },
      { name: 'MongoDB', role: 'Document Data Store', glyph: 'Mg' },
      { name: 'Redis', role: 'In-Memory Caching', glyph: 'Rd' },
    ],
  },
  {
    id: 'cloud',
    category: 'Cloud & Infrastructure',
    summary: 'Cloud-native architectures, containerized deployments, and automated delivery pipelines.',
    accent: 'cyan',
    items: [
      { name: 'AWS', role: 'Cloud Infrastructure', glyph: 'AW' },
      { name: 'Google Cloud', role: 'Cloud & Data Platform', glyph: 'GC' },
      { name: 'Docker', role: 'Containerization', glyph: 'Dk' },
    ],
  },
  {
    id: 'ai',
    category: 'AI & Automation',
    summary: 'Applied intelligence, workflow automation, and generative interfaces grounded in real business value.',
    accent: 'violet',
    items: [
      { name: 'Machine Learning', role: 'Predictive Intelligence', glyph: 'ML' },
      { name: 'Generative AI', role: 'Copilots & Synthesis', glyph: 'AI' },
      { name: 'Intelligent Automation', role: 'Process Orchestration', glyph: 'IA' },
    ],
  },
]
