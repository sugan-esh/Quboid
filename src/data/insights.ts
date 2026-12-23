export interface InsightArticle {
  slug: string
  category: 'Architecture' | 'AI & Automation' | 'Product Engineering' | 'Cloud Strategy'
  title: string
  excerpt: string
  readTime: string
  dateLabel: string
  accent: 'blue' | 'cyan' | 'violet'
  keyTakeaways: string[]
  sections: {
    heading: string
    paragraphs: string[]
  }[]
}

export const insightCategories = [
  'All',
  'Architecture',
  'AI & Automation',
  'Product Engineering',
  'Cloud Strategy',
] as const

export const insights: InsightArticle[] = [
  {
    slug: 'pragmatic-legacy-modernization',
    category: 'Architecture',
    title: 'A Pragmatic Blueprint for Modernizing Legacy Systems Without Stopping the Business',
    excerpt:
      'Why incremental architectural decomposition consistently outperforms high-risk big-bang rewrites when core operations depend on your software.',
    readTime: '6 min read',
    dateLabel: 'Engineering Perspective',
    accent: 'blue',
    keyTakeaways: [
      'Begin by documenting actual business behaviors and integration contracts before selecting new frameworks.',
      'Introduce clean API boundaries so new modules can coexist safely alongside legacy components.',
      'Migrate high-friction domains first to demonstrate tangible operational value early.',
    ],
    sections: [
      {
        heading: 'Why Big-Bang Rewrites Often Stall',
        paragraphs: [
          'When legacy software becomes difficult to change, the instinct to start fresh from a blank repository is understandable. Yet core operational platforms accumulate years of subtle edge cases, business rules, and undocumented integrations that are easy to underestimate.',
          'Attempting to rebuild every capability simultaneously forces teams to maintain two moving targets while business stakeholders wait months for visible progress.',
        ],
      },
      {
        heading: 'Sequencing Change With Clean Boundaries',
        paragraphs: [
          'A safer modernization path separates discovery from replacement. Mapping core domain boundaries, data ownership, and upstream/downstream dependencies clarifies where a clean API facade can isolate legacy internals.',
          'With stable boundaries in place, teams can extract and rebuild one workflow at a time — validating performance, data reconciliation, and user adoption before retiring the older path.',
        ],
      },
      {
        heading: 'Prioritizing What Matters Most',
        paragraphs: [
          'Not every legacy module deserves immediate replacement. Stable systems that rarely change can remain behind clean adapters while engineering attention focuses on bottlenecks that limit customer experience, reliability, or delivery speed.',
        ],
      },
    ],
  },
  {
    slug: 'integrating-ai-into-business-workflows',
    category: 'AI & Automation',
    title: 'Designing Practical AI Features That Teams Actually Trust and Use',
    excerpt:
      'Moving beyond isolated prototypes by grounding generative AI inside permissions, structured workflows, and clear human review loops.',
    readTime: '5 min read',
    dateLabel: 'Applied AI',
    accent: 'violet',
    keyTakeaways: [
      'Embed AI directly inside existing operational screens instead of creating yet another disconnected chat window.',
      'Ground outputs in verified internal data and surface clear source references.',
      'Build lightweight human-in-the-loop review steps for consequential decisions.',
    ],
    sections: [
      {
        heading: 'Start With Friction, Not Model Demos',
        paragraphs: [
          'The strongest AI applications rarely announce themselves with novelty. Instead, they quietly remove repetitive synthesis, triage, formatting, or search steps from workflows teams already perform every day.',
          'Before writing prompts or evaluating models, define the exact operational step being improved, how accuracy will be checked, and what happens when the system is uncertain.',
        ],
      },
      {
        heading: 'Trust Requires Transparency',
        paragraphs: [
          'Enterprise adoption hinges on predictability and accountability. Surfacing citations to source documents, preserving existing role-based access rules, and capturing structured feedback turns an opaque capability into a dependable assistant.',
        ],
      },
      {
        heading: 'Evaluate Continuously',
        paragraphs: [
          'Treat prompts, retrieval pipelines, and model configurations like production software: version them, maintain representative test sets, and observe real failure modes as inputs evolve.',
        ],
      },
    ],
  },
  {
    slug: 'designing-apis-for-long-term-integration',
    category: 'Product Engineering',
    title: 'API Design Principles That Keep Growing Ecosystems Resilient',
    excerpt:
      'How explicit contracts, idempotency, versioning discipline, and thoughtful error semantics reduce integration friction across teams and partners.',
    readTime: '4 min read',
    dateLabel: 'Systems Design',
    accent: 'cyan',
    keyTakeaways: [
      'Model APIs around business resources and workflows rather than mirroring raw database tables.',
      'Design write operations to tolerate retries safely through idempotency keys.',
      'Invest early in clear OpenAPI contracts and structured, actionable error payloads.',
    ],
    sections: [
      {
        heading: 'Contracts Outlive Implementations',
        paragraphs: [
          'Internal databases and service implementations evolve frequently, but the APIs connecting mobile apps, partner tools, and core systems become long-lived commitments. Thoughtful modeling upfront prevents breaking ripples across every consumer.',
        ],
      },
      {
        heading: 'Design for Partial Failure',
        paragraphs: [
          'In distributed systems, network timeouts and downstream hiccups are inevitable. Combining explicit timeout budgets, idempotent write handling, bounded retries, and clear dead-letter visibility keeps workflows recoverable under real load.',
        ],
      },
      {
        heading: 'Documentation as an Engineering Accelerator',
        paragraphs: [
          'Machine-readable specifications generated or validated alongside code shorten onboarding time for both internal engineers and external integration partners — turning connectivity into an asset rather than a support bottleneck.',
        ],
      },
    ],
  },
  {
    slug: 'cloud-foundations-for-growing-products',
    category: 'Cloud Strategy',
    title: 'Right-Sizing Cloud Architecture: Foundations Without Over-Engineering',
    excerpt:
      'A balanced approach to containerization, CI/CD, observability, and cloud topology for startups and scaling enterprises alike.',
    readTime: '5 min read',
    dateLabel: 'Cloud & DevOps',
    accent: 'cyan',
    keyTakeaways: [
      'Favor repeatable automation and observability before introducing heavy multi-cluster complexity.',
      'Keep environments consistent with containers and infrastructure-as-code practices.',
      'Design modularity into the application first so scaling options stay open as usage grows.',
    ],
    sections: [
      {
        heading: 'Complexity Has an Ongoing Cost',
        paragraphs: [
          'Cloud platforms offer extraordinary flexibility, which makes it tempting to adopt intricate distributed topologies far earlier than workload scale demands. Every additional moving part adds operational overhead, failure modes, and debugging time.',
        ],
      },
      {
        heading: 'Invest Early in Automation and Visibility',
        paragraphs: [
          'The highest-leverage cloud investments are straightforward: containerized builds, automated CI/CD pipelines, clean secret management, structured logs, meaningful health checks, and automated backups.',
        ],
      },
      {
        heading: 'Scale Intentionally',
        paragraphs: [
          'When application boundaries and data access patterns are kept disciplined, evolving from a lean initial footprint into horizontally scaled cloud infrastructure becomes a measured transition instead of an emergency overhaul.',
        ],
      },
    ],
  },
]

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((article) => article.slug === slug)
}
