export interface SolutionItem {
  id: string
  number: string
  title: string
  shortLabel: string
  summary: string
  challenge: string
  approach: string
  capabilities: string[]
  outcomes: string[]
  relatedServiceSlugs: string[]
  iconName: string
  accent: 'blue' | 'cyan' | 'violet'
}

export const solutions: SolutionItem[] = [
  {
    id: 'process-automation',
    number: '01',
    title: 'Business Process Automation',
    shortLabel: 'Process Automation',
    summary:
      'Replace repetitive manual handoffs, disconnected spreadsheets, and bottlenecked approvals with resilient digital workflows.',
    challenge:
      'Growing teams lose significant time moving information between emails, documents, and separate business applications — increasing error rates and slowing response cycles.',
    approach:
      'We map end-to-end operational flows, pinpoint high-friction steps, and engineer integrated automation engines combining deterministic business rules with intelligent routing.',
    capabilities: [
      'Approval & exception workflow orchestration',
      'Automated document intake & structured parsing',
      'Event-driven triggers across CRM, ERP, and messaging tools',
      'Real-time operational audit trails & exception queues',
    ],
    outcomes: [
      'Reduced manual coordination overhead',
      'Consistent execution across recurring processes',
      'Clear visibility into workflow bottlenecks',
    ],
    relatedServiceSlugs: ['api-development-and-system-integration', 'ai-and-machine-learning'],
    iconName: 'Workflow',
    accent: 'cyan',
  },
  {
    id: 'enterprise-modernization',
    number: '02',
    title: 'Enterprise Application Modernization',
    shortLabel: 'App Modernization',
    summary:
      'Upgrade monolithic, hard-to-maintain enterprise software into modular, cloud-ready applications without disrupting operations.',
    challenge:
      'Aging architectures often turn small feature updates into risky multi-month projects while limiting scalability, security posture, and developer productivity.',
    approach:
      'Using incremental strangler patterns, clean domain boundaries, and containerized cloud environments, we modernize systems thoughtfully phase by phase.',
    capabilities: [
      'Monolith-to-modular service decomposition',
      'Frontend modernization with React & TypeScript',
      'Cloud-native containerization & CI/CD automation',
      'Zero-surprise parallel migration strategies',
    ],
    outcomes: [
      'Faster, safer release cadence',
      'Improved maintainability & system resilience',
      'Infrastructure prepared for evolving demand',
    ],
    relatedServiceSlugs: ['cloud-and-devops-consulting', 'custom-software-development'],
    iconName: 'Layers',
    accent: 'blue',
  },
  {
    id: 'digital-product-development',
    number: '03',
    title: 'Digital Product Development',
    shortLabel: 'Digital Products',
    summary:
      'Transform product concepts into well-architected, market-ready web and mobile software designed to grow with your users.',
    challenge:
      'Moving from an initial idea to a dependable digital product requires balancing speed to validate assumptions with architectural discipline that prevents immediate rewrites.',
    approach:
      'We pair product discovery, UX prototyping, and iterative full-stack engineering to launch cohesive releases grounded in real user workflows.',
    capabilities: [
      'Product scoping & interactive UX prototyping',
      'Full-stack web & mobile MVP engineering',
      'Scalable multi-tenant SaaS foundations',
      'Analytics instrumentation & iterative release loops',
    ],
    outcomes: [
      'Focused, cohesive product launches',
      'Consistent UX across devices and touchpoints',
      'Clean foundations ready for rapid iteration',
    ],
    relatedServiceSlugs: ['web-application-development', 'mobile-application-development', 'ui-ux-design'],
    iconName: 'Rocket',
    accent: 'violet',
  },
  {
    id: 'legacy-system-transformation',
    number: '04',
    title: 'Legacy System Transformation',
    shortLabel: 'Legacy Transformation',
    summary:
      'Transition critical legacy platforms and fragile data silos onto dependable modern architectures with full business continuity.',
    challenge:
      'Business-critical legacy systems often carry decades of embedded rules, scarce documentation, and brittle integrations that create mounting operational risk.',
    approach:
      'We begin with careful discovery and contract capture, build reliable API bridges, migrate and validate data systematically, and retire legacy components safely.',
    capabilities: [
      'Business rule & data schema discovery',
      'API abstraction & interoperability bridges',
      'Structured data cleansing, mapping & reconciliation',
      'Phased cutover planning & rollback readiness',
    ],
    outcomes: [
      'Lower dependency on aging technology stacks',
      'Preserved institutional logic & data integrity',
      'Smoother integration with modern cloud tools',
    ],
    relatedServiceSlugs: ['it-strategy-and-digital-transformation', 'crm-and-erp-solutions'],
    iconName: 'RefreshCw',
    accent: 'cyan',
  },
  {
    id: 'intelligent-business-apps',
    number: '05',
    title: 'Intelligent Business Applications',
    shortLabel: 'Intelligent Apps',
    summary:
      'Embed practical AI, semantic search, and decision-support intelligence directly inside the tools your teams rely on daily.',
    challenge:
      'Disconnected AI experiments rarely deliver lasting value unless integrated seamlessly into core data models, permissions, and human review workflows.',
    approach:
      'We design secure, grounded intelligence features — from internal knowledge copilots to predictive prioritization — with transparent guardrails and evaluation.',
    capabilities: [
      'Domain-grounded generative AI assistants',
      'Semantic search over internal knowledge & records',
      'Forecasting, classification & anomaly detection',
      'Human-in-the-loop verification & audit logging',
    ],
    outcomes: [
      'Faster access to institutional knowledge',
      'Better-informed operational prioritization',
      'Responsible, auditable AI adoption',
    ],
    relatedServiceSlugs: ['ai-and-machine-learning', 'custom-software-development'],
    iconName: 'BrainCircuit',
    accent: 'violet',
  },
  {
    id: 'architecture-consulting',
    number: '06',
    title: 'Technology Architecture Consulting',
    shortLabel: 'Architecture Consulting',
    summary:
      'Gain objective architectural guidance to resolve bottlenecks, evaluate trade-offs, and establish scalable engineering standards.',
    challenge:
      'Key architectural decisions — data modeling, integration patterns, cloud topology, and security boundaries — shape engineering velocity for years.',
    approach:
      'Our senior consulting perspective helps teams weigh practical trade-offs clearly, document target architectures, and chart realistic execution steps.',
    capabilities: [
      'System architecture & scalability reviews',
      'API contract & data-model design guidance',
      'Security, resilience & observability assessments',
      'Technical due diligence & roadmap framing',
    ],
    outcomes: [
      'Reduced architectural risk on major initiatives',
      'Clear alignment between engineering & leadership',
      'Pragmatic standards teams can actually follow',
    ],
    relatedServiceSlugs: ['it-strategy-and-digital-transformation', 'cloud-and-devops-consulting'],
    iconName: 'Compass',
    accent: 'blue',
  },
]
