export interface ServiceItem {
  slug: string
  number: string
  title: string
  shortTitle: string
  category: 'Engineering' | 'AI & Cloud' | 'Strategy & Systems' | 'Experience & Care'
  tagline: string
  description: string
  overview: string
  iconName: string
  accent: 'blue' | 'cyan' | 'violet'
  challenges: string[]
  capabilities: {
    title: string
    detail: string
  }[]
  deliverables: string[]
  technologies: string[]
  featured?: boolean
}

export const services: ServiceItem[] = [
  {
    slug: 'custom-software-development',
    number: '01',
    title: 'Custom Software Development',
    shortTitle: 'Software Development',
    category: 'Engineering',
    tagline: 'Purpose-built software shaped around how your business actually operates.',
    description:
      'Design and engineer bespoke enterprise software, internal platforms, and mission-critical systems tailored to complex workflows.',
    overview:
      'Off-the-shelf tools rarely fit every nuance of a growing organization. QuboidTech partners with teams to architect, build, and evolve custom software systems that streamline operations, unify data, and create durable competitive differentiation.',
    iconName: 'Code2',
    accent: 'blue',
    featured: true,
    challenges: [
      'Fragmented spreadsheets and manual handoffs slowing core teams',
      'Rigid off-the-shelf software forcing costly workarounds',
      'Systems unable to keep pace with expanding transaction volume or new business models',
    ],
    capabilities: [
      {
        title: 'Domain-Driven Architecture',
        detail: 'Modular system design modeled cleanly around your business entities and rules.',
      },
      {
        title: 'Enterprise Backend Engineering',
        detail: 'Secure, fault-tolerant services built for auditability, resilience, and long-term maintainability.',
      },
      {
        title: 'Workflow & Operations Platforms',
        detail: 'Internal tooling, role-based portals, and approval engines engineered for clarity and speed.',
      },
      {
        title: 'Quality & Security Foundations',
        detail: 'Automated test suites, code quality gates, and secure coding standards from day one.',
      },
    ],
    deliverables: [
      'Technical architecture specification',
      'Production-ready source code & tests',
      'Role-based access & security model',
      'Deployment & operational documentation',
    ],
    technologies: ['Java', 'Spring Boot', 'Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'web-application-development',
    number: '02',
    title: 'Web Application Development',
    shortTitle: 'Web Applications',
    category: 'Engineering',
    tagline: 'Fast, resilient web platforms built for scale, clarity, and everyday adoption.',
    description:
      'Craft modern SaaS products, customer portals, and enterprise web applications combining refined UX with solid full-stack engineering.',
    overview:
      'Modern web applications act as the primary workspace for customers, partners, and internal teams. We engineer responsive, accessible, and fast web platforms with clean frontend architecture and dependable backend APIs.',
    iconName: 'Globe',
    accent: 'cyan',
    challenges: [
      'Slow, dated web interfaces causing user frustration and drop-off',
      'Inconsistent UX across desktop, tablet, and mobile viewports',
      'Frontend codebases that become brittle and difficult to extend',
    ],
    capabilities: [
      {
        title: 'SaaS & Multi-Tenant Platforms',
        detail: 'Full-featured web applications built with clear tenancy, billing readiness, and analytics hooks.',
      },
      {
        title: 'Customer & Partner Portals',
        detail: 'Self-service experiences that reduce manual support overhead and improve transparency.',
      },
      {
        title: 'Performance Optimization',
        detail: 'Code splitting, efficient data fetching, caching strategies, and Core Web Vitals focus.',
      },
      {
        title: 'Accessible Interface Engineering',
        detail: 'Semantic HTML, keyboard navigation, and contrast discipline across every workflow.',
      },
    ],
    deliverables: [
      'Responsive component library',
      'Full-stack web application',
      'API integration layer',
      'Performance & accessibility review',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    slug: 'mobile-application-development',
    number: '03',
    title: 'Mobile Application Development',
    shortTitle: 'Mobile Apps',
    category: 'Engineering',
    tagline: 'Intuitive mobile experiences connecting teams and customers everywhere.',
    description:
      'Build reliable, responsive mobile applications engineered for smooth interactions, offline resilience, and secure backend connectivity.',
    overview:
      'Whether launching a customer-facing product or equipping field operations, mobile apps must feel effortless and dependable. We approach mobile development with disciplined UX, clean state architecture, and synchronized backend APIs.',
    iconName: 'Smartphone',
    accent: 'violet',
    challenges: [
      'Clunky mobile web experiences falling short of user expectations',
      'Unreliable connectivity impacting field and remote workflows',
      'Disconnected mobile apps out of sync with core web platforms',
    ],
    capabilities: [
      {
        title: 'Cross-Platform Engineering',
        detail: 'Maintainable shared codebases delivering consistent quality across iOS and Android.',
      },
      {
        title: 'Offline-Ready Workflows',
        detail: 'Local caching, queued updates, and graceful conflict handling for real-world environments.',
      },
      {
        title: 'Push & Real-Time Updates',
        detail: 'Timely notifications, live status tracking, and event-driven synchronization.',
      },
      {
        title: 'Backend API Cohesion',
        detail: 'Purpose-tuned endpoints designed to minimize payload overhead and battery impact.',
      },
    ],
    deliverables: [
      'Mobile UI/UX prototypes',
      'Application builds for testing & release',
      'Integrated backend APIs',
      'Release readiness checklist',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    slug: 'ai-and-machine-learning',
    number: '04',
    title: 'AI & Machine Learning',
    shortTitle: 'AI Solutions',
    category: 'AI & Cloud',
    tagline: 'Practical intelligence applied to real workflows, data, and decisions.',
    description:
      'Integrate machine learning, generative AI assistants, and intelligent automation directly into your software and operational processes.',
    overview:
      'Effective AI starts with clear business utility and trustworthy data — not hype. QuboidTech helps organizations identify high-impact automation and intelligence opportunities, design safe architectures, and embed AI cleanly inside everyday tools.',
    iconName: 'BrainCircuit',
    accent: 'violet',
    featured: true,
    challenges: [
      'High volumes of unstructured documents and operational data going underutilized',
      'Repetitive triage, classification, and synthesis tasks straining skilled teams',
      'Uncertainty around integrating generative AI securely and reliably into existing apps',
    ],
    capabilities: [
      {
        title: 'Generative AI & Copilots',
        detail: 'Context-aware assistants, semantic search, and document synthesis grounded in approved data.',
      },
      {
        title: 'Predictive Analytics & ML',
        detail: 'Forecasting, anomaly detection, and recommendation pipelines aligned to operational metrics.',
      },
      {
        title: 'Intelligent Workflow Automation',
        detail: 'Combining structured business rules with AI reasoning to accelerate multi-step operations.',
      },
      {
        title: 'Guardrails & Evaluation',
        detail: 'Human-in-the-loop review paths, observability, and structured quality evaluation.',
      },
    ],
    deliverables: [
      'AI feasibility & data readiness assessment',
      'Working model or assistant integration',
      'Prompt, retrieval & evaluation framework',
      'Operational monitoring guidelines',
    ],
    technologies: ['Python', 'Machine Learning', 'Generative AI', 'Intelligent Automation', 'PostgreSQL', 'Google Cloud'],
  },
  {
    slug: 'cloud-and-devops-consulting',
    number: '05',
    title: 'Cloud & DevOps Consulting',
    shortTitle: 'Cloud Consulting',
    category: 'AI & Cloud',
    tagline: 'Resilient cloud foundations and automated delivery built for confidence.',
    description:
      'Architect scalable cloud infrastructure, modernize deployment pipelines, and strengthen reliability across AWS and Google Cloud environments.',
    overview:
      'Cloud flexibility only pays off when architecture, automation, and cost discipline work together. We help engineering teams design cloud-native environments, containerize workloads, and streamline continuous delivery.',
    iconName: 'CloudCog',
    accent: 'cyan',
    featured: true,
    challenges: [
      'Manual deployments introducing downtime risk and slow release cycles',
      'Unpredictable infrastructure spend without clear resource governance',
      'Limited visibility into application health, logs, and performance bottlenecks',
    ],
    capabilities: [
      {
        title: 'Cloud Architecture Design',
        detail: 'Well-structured networking, compute, and storage architectures tailored to workload profiles.',
      },
      {
        title: 'CI/CD Pipeline Automation',
        detail: 'Repeatable build, test, and deployment workflows that shorten feedback loops.',
      },
      {
        title: 'Containerization & Environments',
        detail: 'Consistent development, staging, and production environments powered by Docker.',
      },
      {
        title: 'Observability & Cost Awareness',
        detail: 'Structured logging, metrics, alerting, and architectural rightsizing practices.',
      },
    ],
    deliverables: [
      'Cloud architecture blueprint',
      'Containerized deployment configurations',
      'Automated CI/CD pipelines',
      'Observability & incident runbook',
    ],
    technologies: ['AWS', 'Google Cloud', 'Docker', 'PostgreSQL', 'Redis', 'Node.js'],
  },
  {
    slug: 'it-strategy-and-digital-transformation',
    number: '06',
    title: 'IT Strategy & Digital Transformation',
    shortTitle: 'Digital Transformation',
    category: 'Strategy & Systems',
    tagline: 'Clear technology direction aligned to business growth and resilience.',
    description:
      'Guide leadership teams through architecture decisions, system modernization roadmaps, and pragmatic digital transformation initiatives.',
    overview:
      'Technology transformation succeeds when strategy translates cleanly into execution. We work alongside founders, CTOs, and business leaders to evaluate current landscapes, prioritize high-leverage initiatives, and sequence delivery thoughtfully.',
    iconName: 'Compass',
    accent: 'blue',
    challenges: [
      'Competing software priorities without a unified multi-quarter roadmap',
      'Technical debt stalling product velocity and operational flexibility',
      'Evaluating build-versus-buy decisions under real budget and timeline constraints',
    ],
    capabilities: [
      {
        title: 'Technology Audits & Assessments',
        detail: 'Objective evaluation of codebase health, architecture bottlenecks, and integration risks.',
      },
      {
        title: 'Modernization Roadmaps',
        detail: 'Phased transition plans that reduce risk without halting daily business operations.',
      },
      {
        title: 'Architecture Advisory',
        detail: 'Guidance on platform selection, data strategy, modularity, and scalability planning.',
      },
      {
        title: 'Digital Initiative Framing',
        detail: 'Aligning executive goals with concrete engineering milestones and ownership.',
      },
    ],
    deliverables: [
      'Current-state technical assessment',
      'Target-state architecture vision',
      'Prioritized implementation roadmap',
      'Build vs. buy decision matrix',
    ],
    technologies: ['React', 'Java', 'Spring Boot', 'Python', 'AWS', 'Google Cloud'],
  },
  {
    slug: 'crm-and-erp-solutions',
    number: '07',
    title: 'CRM & ERP Solutions',
    shortTitle: 'CRM & ERP',
    category: 'Strategy & Systems',
    tagline: 'Connected core business systems built around how your teams work.',
    description:
      'Design, customize, and integrate CRM and ERP capabilities to unify customer relationships, inventory, operations, and reporting.',
    overview:
      'Core business platforms are the backbone of operational clarity. Whether building tailored operational modules or integrating existing systems across sales, finance, and fulfillment, we focus on reliable data flow and intuitive usability.',
    iconName: 'Database',
    accent: 'cyan',
    challenges: [
      'Customer and operational records siloed across disconnected tools',
      'Teams re-entering identical data across sales, billing, and fulfillment',
      'Delayed reporting preventing timely operational decisions',
    ],
    capabilities: [
      {
        title: 'Tailored Operational Modules',
        detail: 'Custom CRM pipelines, order management, inventory tracking, and service dashboards.',
      },
      {
        title: 'Cross-System Synchronization',
        detail: 'Reliable two-way data synchronization connecting ERP, CRM, and finance platforms.',
      },
      {
        title: 'Role-Based Reporting Views',
        detail: 'Clear operational visibility tailored for leadership, managers, and frontline teams.',
      },
      {
        title: 'Data Migration & Hygiene',
        detail: 'Structured mapping, validation, and transition strategies for legacy business records.',
      },
    ],
    deliverables: [
      'Unified data model & mapping',
      'Custom modules or integration connectors',
      'Operational dashboard views',
      'Migration & validation scripts',
    ],
    technologies: ['Java', 'Spring Boot', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    slug: 'api-development-and-system-integration',
    number: '08',
    title: 'API Development & System Integration',
    shortTitle: 'API & Integration',
    category: 'Strategy & Systems',
    tagline: 'Clean, secure connectivity uniting platforms, partners, and data.',
    description:
      'Engineer well-documented APIs, event-driven integrations, and middleware layers that turn isolated tools into one coherent ecosystem.',
    overview:
      'Modern enterprises rely on dozens of specialized platforms. We design reliable integration layers and API contracts that keep data consistent, protect system boundaries, and make future additions effortless.',
    iconName: 'Network',
    accent: 'blue',
    challenges: [
      'Brittle point-to-point scripts breaking silently when third-party APIs change',
      'Inconsistent customer or inventory records across downstream tools',
      'Missing API documentation slowing partner and internal team integration',
    ],
    capabilities: [
      {
        title: 'RESTful & Event-Driven APIs',
        detail: 'Cleanly versioned API contracts with clear schemas, pagination, and error handling.',
      },
      {
        title: 'Third-Party Platform Integration',
        detail: 'Resilient connectors with retries, idempotency, rate-limit awareness, and alerting.',
      },
      {
        title: 'Legacy Bridge & Middleware',
        detail: 'Abstraction layers enabling modern apps to interface safely with older core systems.',
      },
      {
        title: 'API Security & Governance',
        detail: 'Authentication, authorization, input validation, and structured audit logging.',
      },
    ],
    deliverables: [
      'OpenAPI / integration specification',
      'Integration services & connectors',
      'Error handling & retry architecture',
      'Partner onboarding documentation',
    ],
    technologies: ['Node.js', 'Java', 'Spring Boot', 'Python', 'Redis', 'Docker'],
  },
  {
    slug: 'ui-ux-design',
    number: '09',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    category: 'Experience & Care',
    tagline: 'Thoughtful digital experiences engineered for clarity, trust, and usability.',
    description:
      'Translate complex workflows into clean, accessible interfaces, cohesive design systems, and engaging product experiences.',
    overview:
      'Great software feels obvious to use, even when solving sophisticated business problems. Our design practice blends structural information architecture, refined visual craft, and close collaboration with frontend engineering.',
    iconName: 'Layers',
    accent: 'violet',
    challenges: [
      'Feature-heavy products overwhelming users with cluttered screens',
      'Inconsistent visual patterns undermining brand trust across products',
      'Gaps between design mockups and what actually ships in production',
    ],
    capabilities: [
      {
        title: 'UX Architecture & User Flows',
        detail: 'Simplifying complex multi-step journeys into logical, low-friction workflows.',
      },
      {
        title: 'Interactive Prototyping',
        detail: 'Validating navigation, hierarchy, and interactions early before full engineering begins.',
      },
      {
        title: 'Scalable Design Systems',
        detail: 'Reusable typography, spacing, color tokens, and component states for lasting consistency.',
      },
      {
        title: 'Design-to-Engineering Alignment',
        detail: 'Practical specs covering responsive breakpoints, edge cases, and accessibility.',
      },
    ],
    deliverables: [
      'User flow diagrams & wireframes',
      'High-fidelity responsive UI designs',
      'Component & token design system',
      'Interactive handoff prototype',
    ],
    technologies: ['React', 'Next.js', 'TypeScript'],
  },
  {
    slug: 'software-maintenance-and-support',
    number: '10',
    title: 'Software Maintenance & Support',
    shortTitle: 'Maintenance & Support',
    category: 'Experience & Care',
    tagline: 'Dependable ongoing stewardship keeping your platforms healthy and current.',
    description:
      'Ensure long-term reliability through proactive monitoring, bug resolution, dependency upgrades, performance tuning, and iterative enhancements.',
    overview:
      'Launching software is the beginning of its lifecycle, not the finish line. QuboidTech provides structured engineering continuity to keep business-critical applications secure, stable, and ready for future requirements.',
    iconName: 'ShieldCheck',
    accent: 'cyan',
    challenges: [
      'Aging dependencies and unpatched libraries accumulating security exposure',
      'Gradual performance degradation as datasets and usage expand',
      'No dedicated engineering capacity to address enhancements and edge-case bugs',
    ],
    capabilities: [
      {
        title: 'Stability & Bug Resolution',
        detail: 'Root-cause diagnostics and disciplined fixes that prevent recurring regressions.',
      },
      {
        title: 'Security & Dependency Updates',
        detail: 'Routine framework upgrades, patching workflows, and configuration hygiene.',
      },
      {
        title: 'Performance & Database Tuning',
        detail: 'Query optimization, caching improvements, and resource efficiency analysis.',
      },
      {
        title: 'Continuous Feature Evolution',
        detail: 'Incremental enhancements shipped smoothly alongside routine maintenance.',
      },
    ],
    deliverables: [
      'System health & dependency baseline',
      'Structured maintenance workflow',
      'Performance optimization reports',
      'Iterative release notes',
    ],
    technologies: ['Java', 'Spring Boot', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
  },
]

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug)
}

export const serviceCategories = [
  'All',
  'Engineering',
  'AI & Cloud',
  'Strategy & Systems',
  'Experience & Care',
] as const
