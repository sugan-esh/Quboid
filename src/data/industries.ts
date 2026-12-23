export interface IndustryItem {
  id: string
  number: string
  name: string
  tagline: string
  description: string
  focusAreas: string[]
  iconName: string
  accent: 'blue' | 'cyan' | 'violet'
  motif: 'pulse' | 'grid' | 'ledger' | 'nodes' | 'gears' | 'route' | 'blocks' | 'orbit'
}

export const industries: IndustryItem[] = [
  {
    id: 'healthcare',
    number: '01',
    name: 'Healthcare',
    tagline: 'Connected digital care & operational clarity',
    description:
      'Thoughtfully engineered patient portals, scheduling workflows, interoperable APIs, and data platforms designed around privacy and usability.',
    focusAreas: [
      'Patient & provider portal experiences',
      'Interoperable workflow integrations',
      'Secure clinical operations tooling',
      'Automated intake & document handling',
    ],
    iconName: 'Activity',
    accent: 'cyan',
    motif: 'pulse',
  },
  {
    id: 'education',
    number: '02',
    name: 'Education',
    tagline: 'Modern learning & institutional platforms',
    description:
      'Accessible learning ecosystems, administrative automation, student portals, and analytics tooling that support educators and learners alike.',
    focusAreas: [
      'Learning management & assessment interfaces',
      'Admissions & academic workflow automation',
      'Cross-device student & faculty portals',
      'Structured content & knowledge systems',
    ],
    iconName: 'GraduationCap',
    accent: 'blue',
    motif: 'grid',
  },
  {
    id: 'financial-services',
    number: '03',
    name: 'Financial Services',
    tagline: 'Resilient, auditable digital systems',
    description:
      'Precision-focused platforms emphasizing data integrity, clear authorization models, API connectivity, and responsive reporting workflows.',
    focusAreas: [
      'Client onboarding & self-service portals',
      'Ledger-grade API & integration architecture',
      'Automated reconciliation & reporting views',
      'Security-conscious role & audit foundations',
    ],
    iconName: 'Landmark',
    accent: 'violet',
    motif: 'ledger',
  },
  {
    id: 'retail-ecommerce',
    number: '04',
    name: 'Retail & E-commerce',
    tagline: 'Unified commerce & customer experiences',
    description:
      'Fast web storefronts, inventory synchronization, order orchestration, and customer insight tools built for seamless omnichannel journeys.',
    focusAreas: [
      'Custom commerce & storefront applications',
      'Real-time inventory & ERP synchronization',
      'Order fulfillment & returns workflows',
      'Intelligent product discovery & search',
    ],
    iconName: 'ShoppingBag',
    accent: 'cyan',
    motif: 'nodes',
  },
  {
    id: 'manufacturing',
    number: '05',
    name: 'Manufacturing',
    tagline: 'Streamlined operations & connected visibility',
    description:
      'Operational dashboards, production tracking platforms, quality workflows, and ERP integrations that bring clarity to complex supply chains.',
    focusAreas: [
      'Production & inventory visibility platforms',
      'Quality inspection & exception tracking',
      'Supplier & procurement portal tooling',
      'Legacy system modernization & API bridges',
    ],
    iconName: 'Factory',
    accent: 'blue',
    motif: 'gears',
  },
  {
    id: 'logistics',
    number: '06',
    name: 'Logistics',
    tagline: 'Real-time coordination across every node',
    description:
      'Shipment visibility dashboards, dispatch orchestration, mobile field workflows, and carrier API integrations designed for operational agility.',
    focusAreas: [
      'Shipment & milestone tracking platforms',
      'Dispatch & warehouse workflow automation',
      'Mobile-ready field & delivery applications',
      'Carrier, WMS & billing system integration',
    ],
    iconName: 'Truck',
    accent: 'violet',
    motif: 'route',
  },
  {
    id: 'real-estate',
    number: '07',
    name: 'Real Estate',
    tagline: 'Digital property & portfolio management',
    description:
      'Property discovery platforms, tenant and lease portals, CRM workflows, and portfolio analytics engineered for clarity and responsiveness.',
    focusAreas: [
      'Property search & listing web platforms',
      'Tenant, broker & maintenance portals',
      'CRM & lead workflow automation',
      'Portfolio & occupancy reporting dashboards',
    ],
    iconName: 'Building2',
    accent: 'cyan',
    motif: 'blocks',
  },
  {
    id: 'startups-emerging',
    number: '08',
    name: 'Startups & Emerging Businesses',
    tagline: 'From early concept to scalable foundation',
    description:
      'Pragmatic product architecture, MVP engineering, UI/UX design, and technical advisory tailored to help ambitious founders move quickly without fragile shortcuts.',
    focusAreas: [
      'Product discovery & rapid prototyping',
      'Full-stack MVP web & mobile engineering',
      'Scalable cloud & database foundations',
      'Ongoing iteration & technical partnership',
    ],
    iconName: 'Sparkles',
    accent: 'blue',
    motif: 'orbit',
  },
]
