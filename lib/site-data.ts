export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  editorialDetail: string;
  theme: 'burgundy' | 'emerald' | 'emerald-gold' | 'charcoal-gold';
  deliverables: string[];
  outcomes: string[];
  featuredCapabilities: {
    title: string;
    description: string;
  }[];
  seoTitle: string;
  seoDescription: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  number: string;
  title: string;
  client: string;
  label: string;
  industry: string;
  category: 'Brand & Digital' | 'Custom Software' | 'AI & Automation' | 'Flagship Commerce';
  services: string[];
  summary: string;
  image: string;
  imageAlt: string;
  accent: 'burgundy' | 'emerald' | 'gold';
  marketFocus: string;
  metrics: {
    value: string;
    label: string;
  }[];
  challenge: string;
  approach: string;
  deliverables: string[];
  architectureHighlights: string[];
}

export interface AIWorkflowBlueprint {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  nodes: {
    step: string;
    label: string;
    detail: string;
  }[];
  practicalUseCases: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  detail: string;
  keyOutputs: string[];
}

export interface TechCategory {
  id: string;
  label: string;
  summary: string;
  technologies: {
    name: string;
    role: string;
  }[];
}

export interface InsightArticle {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  accent: 'emerald' | 'burgundy' | 'gold';
  author: {
    name: string;
    role: string;
  };
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const SITE_CONFIG = {
  brandName: 'LUBB Integrated',
  shortName: 'LUBB',
  coreStatement: 'We Design. We Develop. We Automate. We Accelerate.',
  primaryPositioning: 'Your vision. Our technology. Limitless possibilities.',
  supportingStatement:
    'We bring creativity, technology, and intelligence together to help businesses build stronger digital experiences, operate smarter, and grow faster.',
  url: process.env.APP_URL || 'https://lubbintegrated.com',
  contact: {
    email: 'hello@lubbintegrated.com',
    phoneRiyadh: '+966 11 482 9100',
    phoneAmsterdam: '+31 20 808 4210',
    hubs: [
      {
        region: 'Saudi Arabia',
        city: 'Riyadh',
        note: 'Regional client advisory & digital transformation delivery',
      },
      {
        region: 'Netherlands',
        city: 'Amsterdam',
        note: 'European creative technology & engineering studio',
      },
      {
        region: 'International',
        city: 'Global Delivery',
        note: 'Cross-border digital architecture for international organizations',
      },
    ],
    social: [
      { label: 'LinkedIn', href: '#contact', note: 'Configurable profile link' },
      { label: 'Instagram', href: '#contact', note: 'Configurable profile link' },
      { label: 'X', href: '#contact', note: 'Configurable profile link' },
    ],
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'design-branding',
    number: '01',
    slug: 'design-and-branding',
    title: 'Design & Branding',
    shortTitle: 'Design & Branding',
    tagline: 'Distinctive visual authority crafted for enduring market presence.',
    summary:
      'Strategic brand positioning, cohesive identity systems, and editorial digital interfaces designed to distinguish ambitious organizations.',
    editorialDetail:
      'Strong brands are built on clarity before ornament. We shape brand strategy, visual identity systems, typography, and digital product design as one unified language—giving organizations an unmistakable presence across every touchpoint.',
    theme: 'burgundy',
    deliverables: [
      'Brand Strategy',
      'Brand Identity',
      'Logo Design',
      'Visual Identity Systems',
      'Graphic Design',
      'UI/UX Design',
      'Creative Direction',
      'Digital Design',
    ],
    outcomes: [
      'Cohesive brand architecture across physical and digital channels',
      'Documented design systems built for internal and external teams',
      'High-conversion interface design grounded in usability research',
    ],
    featuredCapabilities: [
      {
        title: 'Identity Architecture',
        description:
          'Foundational brand positioning, visual language, typography hierarchies, and adaptable multi-market identity guidelines.',
      },
      {
        title: 'Interface & Experience Design',
        description:
          'Interactive prototypes, editorial web systems, and accessible component libraries engineered for clarity and speed.',
      },
      {
        title: 'Art & Creative Direction',
        description:
          'Cohesive photography direction, visual storytelling, and campaign aesthetics that elevate perceived value.',
      },
    ],
    seoTitle: 'Design & Branding Agency | LUBB Integrated',
    seoDescription:
      'Brand strategy, visual identity systems, UI/UX design, and creative direction crafted by LUBB Integrated for Saudi Arabia, the Netherlands, and global brands.',
  },
  {
    id: 'website-development',
    number: '02',
    slug: 'website-design-and-development',
    title: 'Website Design & Development',
    shortTitle: 'Website Development',
    tagline: 'Bespoke digital flagships engineered for speed, craft, and conversion.',
    summary:
      'Custom corporate websites, editorial digital flagships, headless CMS platforms, and e-commerce architectures built without generic templates.',
    editorialDetail:
      'Your website is the center of commercial trust. We design and engineer custom web experiences from first wireframe to production deployment—balancing refined visual motion with technical SEO, Core Web Vitals, and effortless content management.',
    theme: 'emerald',
    deliverables: [
      'Website Design',
      'Website Development',
      'Custom Website Development',
      'Corporate Websites',
      'Landing Pages',
      'Custom CMS Development',
      'E-commerce Development',
      'Responsive Web Design',
      'Website Redesign',
    ],
    outcomes: [
      'Clean, maintainable modern frontend and headless CMS architectures',
      'Multilingual and international SEO readiness across English, Arabic, and Dutch markets',
      'Conversion-engineered user journeys tailored to decision-makers',
    ],
    featuredCapabilities: [
      {
        title: 'Custom Digital Flagships',
        description:
          'Bespoke Next.js and React websites crafted with expressive typography, intentional motion, and sub-second load performance.',
      },
      {
        title: 'Editorial CMS & Localization',
        description:
          'Structured content modeling with full RTL/LTR support so marketing teams publish confidently across regions.',
      },
      {
        title: 'Commerce & Conversion Platforms',
        description:
          'High-trust e-commerce storefronts and landing systems built to convert qualified visitors into clients.',
      },
    ],
    seoTitle: 'Custom Website Design & Development | LUBB Integrated',
    seoDescription:
      'Custom corporate websites, headless CMS platforms, and high-performing e-commerce development by LUBB Integrated.',
  },
  {
    id: 'custom-software',
    number: '03',
    slug: 'custom-software-and-web-applications',
    title: 'Custom Software & Web Applications',
    shortTitle: 'Custom Software',
    tagline: 'Tailored business platforms built around how your organization actually operates.',
    summary:
      'Full-stack web applications, client portals, executive dashboards, booking engines, and resilient API integrations.',
    editorialDetail:
      'When off-the-shelf software forces awkward workarounds, custom engineering creates lasting leverage. We architect secure, scalable web applications and operational platforms tailored directly to your workflows, permissions, and data models.',
    theme: 'emerald',
    deliverables: [
      'Web Applications',
      'Custom Business Applications',
      'Customer Portals',
      'Admin Dashboards',
      'Booking Systems',
      'Custom Software',
      'API Integrations',
      'Business Platforms',
    ],
    outcomes: [
      'Unified operational visibility through bespoke dashboards and portals',
      'Clean API orchestration connecting ERP, CRM, and payment infrastructure',
      'Type-safe, modular codebases designed for long-term scalability',
    ],
    featuredCapabilities: [
      {
        title: 'Client & Partner Portals',
        description:
          'Authenticated self-service environments for onboarding, project visibility, document management, and billing.',
      },
      {
        title: 'Operational Dashboards & Systems',
        description:
          'Custom scheduling, booking, inventory, and administrative control centers designed for daily clarity.',
      },
      {
        title: 'API & Ecosystem Integration',
        description:
          'Reliable middleware and webhooks synchronizing data cleanly across existing enterprise software stacks.',
      },
    ],
    seoTitle: 'Custom Software & Web Applications | LUBB Integrated',
    seoDescription:
      'Full-stack web applications, customer portals, admin dashboards, and API integrations engineered by LUBB Integrated.',
  },
  {
    id: 'ai-automation',
    number: '04',
    slug: 'ai-and-automation',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Practical artificial intelligence and workflow systems that eliminate operational friction.',
    summary:
      'Custom AI agents, intelligent customer support, lead qualification pipelines, and end-to-end business process automation.',
    editorialDetail:
      'We build applied AI systems grounded in real operational workflows—never hollow novelty. From domain-trained customer support agents to automated CRM qualification and internal knowledge pipelines, every system is engineered with human oversight, security, and measurable utility.',
    theme: 'emerald-gold',
    deliverables: [
      'Custom AI Agents',
      'AI Chatbots',
      'AI Customer Support',
      'Business Process Automation',
      'Workflow Automation',
      'Intelligent Lead Management',
      'AI Integrations',
      'Custom AI Solutions',
    ],
    outcomes: [
      'Faster response cycles across customer inquiries and lead intake',
      'Automated cross-tool workflows connecting email, CRM, and operations',
      'Private, controlled AI integrations aligned with business rules',
    ],
    featuredCapabilities: [
      {
        title: 'Custom AI Agents & Support',
        description:
          'Context-aware conversational assistants grounded in verified company documentation with clean human handoff.',
      },
      {
        title: 'Intelligent Lead & Pipeline Automation',
        description:
          'Automated intake, structured enrichment, qualification routing, and tailored follow-up sequences.',
      },
      {
        title: 'End-to-End Workflow Orchestration',
        description:
          'Event-driven automation connecting internal databases, documents, messaging, and reporting tools.',
      },
    ],
    seoTitle: 'AI Agents & Business Process Automation | LUBB Integrated',
    seoDescription:
      'Custom AI agents, intelligent chatbots, workflow automation, and tailored AI integrations engineered by LUBB Integrated.',
  },
  {
    id: 'digital-marketing-seo',
    number: '05',
    slug: 'digital-marketing-and-seo',
    title: 'Digital Marketing & SEO',
    shortTitle: 'Digital Marketing & SEO',
    tagline: 'Search architecture and growth strategy engineered for qualified demand.',
    summary:
      'Technical SEO, international search strategy, conversion rate optimization, and full-funnel digital marketing campaigns.',
    editorialDetail:
      'Visibility only matters when it reaches the right decision-makers. We pair deep technical SEO foundations with structured content strategy and conversion optimization—supporting sustainable organic growth across Saudi Arabia, the Netherlands, and international markets.',
    theme: 'emerald-gold',
    deliverables: [
      'Technical SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Local SEO',
      'Content Strategy',
      'Digital Marketing',
      'Search Engine Optimization',
      'Conversion Optimization',
      'Marketing Campaigns',
    ],
    outcomes: [
      'Clean crawl architecture, structured data, and Core Web Vitals optimization',
      'International and multilingual search visibility without duplicate doorways',
      'Data-informed landing page and funnel conversion improvements',
    ],
    featuredCapabilities: [
      {
        title: 'Technical & International SEO',
        description:
          'Information architecture, Schema.org structured data, hreflang localization, and indexation governance.',
      },
      {
        title: 'Conversion Rate Optimization',
        description:
          'Systematic analysis of user journeys, messaging clarity, and inquiry flows to turn traffic into pipeline.',
      },
      {
        title: 'Strategic Campaigns & Content',
        description:
          'Search-aligned editorial strategies and targeted acquisition campaigns built for commercial intent.',
      },
    ],
    seoTitle: 'Technical SEO & Digital Marketing | LUBB Integrated',
    seoDescription:
      'Technical SEO, international search strategy, conversion optimization, and digital marketing for Saudi Arabia, the Netherlands, and global businesses.',
  },
  {
    id: 'creative-content',
    number: '06',
    slug: 'creative-and-content',
    title: 'Creative & Content',
    shortTitle: 'Creative & Content',
    tagline: 'Editorial storytelling, motion graphics, and campaign visuals that hold attention.',
    summary:
      'Social media design systems, motion graphics, campaign creatives, and structured visual content production.',
    editorialDetail:
      'Consistent creative output sustains brand authority long after launch day. Our studio produces editorial visual systems, refined motion design, and campaign assets that carry your identity cleanly across social platforms and digital media.',
    theme: 'burgundy',
    deliverables: [
      'Social Media Management',
      'Social Media Design',
      'Content Creation',
      'Motion Graphics',
      'Marketing Creatives',
      'Digital Campaigns',
      'Visual Content Production',
    ],
    outcomes: [
      'Cohesive visual storytelling aligned with core brand standards',
      'Modular social and campaign templates for agile marketing execution',
      'Refined motion graphics designed for clarity and recall',
    ],
    featuredCapabilities: [
      {
        title: 'Editorial Social Systems',
        description:
          'Strategic social presence management paired with disciplined art direction and brand-consistent templates.',
      },
      {
        title: 'Motion & Digital Campaigns',
        description:
          'Purposeful motion graphics, product launch visuals, and multi-format campaign assets.',
      },
      {
        title: 'Visual Content Production',
        description:
          'Art-directed visual narratives tailored for executive positioning, digital flagships, and paid media.',
      },
    ],
    seoTitle: 'Creative Direction, Content & Motion | LUBB Integrated',
    seoDescription:
      'Social media design, motion graphics, digital campaigns, and visual content production by LUBB Integrated.',
  },
  {
    id: 'digital-infrastructure',
    number: '07',
    slug: 'digital-infrastructure',
    title: 'Digital Infrastructure',
    shortTitle: 'Digital Infrastructure',
    tagline: 'Resilient hosting, security, and ongoing stewardship for mission-critical digital assets.',
    summary:
      'Managed cloud hosting, domain architecture, business email, security hardening, performance tuning, and dedicated technical support.',
    editorialDetail:
      'Great digital platforms demand dependable foundations. We manage cloud hosting, DNS and domain governance, security updates, performance monitoring, and continuous technical stewardship so your digital ecosystem stays fast, resilient, and protected.',
    theme: 'charcoal-gold',
    deliverables: [
      'Website Hosting',
      'Domain Registration',
      'Domain Management',
      'Professional Business Email',
      'Website Maintenance',
      'Website Security',
      'Performance Optimization',
      'Technical Support',
    ],
    outcomes: [
      'Hardened cloud deployment pipelines with proactive uptime stewardship',
      'Clean DNS, SSL, and authenticated professional email configurations',
      'Long-term technical support from the team that built the platform',
    ],
    featuredCapabilities: [
      {
        title: 'Cloud Hosting & Performance',
        description:
          'Edge-cached deployment architectures, asset optimization, and continuous Core Web Vitals monitoring.',
      },
      {
        title: 'Domains, Email & Governance',
        description:
          'Centralized domain portfolio management, SPF/DKIM/DMARC authentication, and enterprise business email setup.',
      },
      {
        title: 'Security & Long-Term Maintenance',
        description:
          'Scheduled dependency updates, vulnerability audits, automated backups, and responsive technical assistance.',
      },
    ],
    seoTitle: 'Digital Infrastructure, Hosting & Security | LUBB Integrated',
    seoDescription:
      'Managed website hosting, domain management, business email, security, and technical maintenance by LUBB Integrated.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'mavera-hospitality',
    slug: 'mavera-hospitality-platform',
    number: '01',
    title: 'Mavera',
    client: 'Mavera Hospitality Group',
    label: 'Case Study · 2026',
    industry: 'Hospitality & Event Venues',
    category: 'Custom Software',
    services: ['Branding', 'Product', 'Website'],
    summary:
      'Complete brand architecture, bilingual booking flagship, and custom hall operations platform managing 1,400+ private venue reservations across Riyadh.',
    image: '/images/work_mavera_hospitality_1797339736308.jpg',
    imageAlt:
      'Mavera luxury private hospitality lobby in Riyadh featuring fluted walnut wall paneling, honed travertine reception desk, and sculpted olive tree in natural daylight',
    accent: 'emerald',
    marketFocus: 'Riyadh, Saudi Arabia',
    metrics: [
      { value: '1,428', label: 'Bookings Managed' },
      { value: 'SAR 487K', label: 'Monthly Volume' },
      { value: '76%', label: 'Hall Occupancy' },
    ],
    challenge:
      'Mavera’s private event venues in Riyadh were growing rapidly, yet hall inquiries, deposits, floor plans, and concierge schedules were fragmented across spreadsheets and messaging apps—slowing response times and causing double-booking friction.',
    approach:
      'We re-architected Mavera from brand identity to full-stack software: designing a serene Arabic-English booking website paired with a dark-mode operations cockpit for live hall availability, revenue tracking, and automated client contracts.',
    deliverables: [
      'Brand Identity & Digital Guidelines',
      'Bilingual Venue Booking Website (AR / EN)',
      'Custom Hall Operations & CRM Dashboard',
      'Automated Deposit & Contract Workflow',
    ],
    architectureHighlights: [
      'Real-time multi-hall calendar engine with conflict locking and dynamic pricing rules',
      'Integrated regional payment gateway with instant invoice generation',
      'Role-scoped dashboards for venue managers, sales directors, and hospitality staff',
    ],
  },
  {
    id: 'nukhbat-heritage',
    slug: 'nukhbat-brand-and-digital-experience',
    number: '02',
    title: 'Nukhbat',
    client: 'Nukhbat Heritage Holdings',
    label: 'Case Study · 2026',
    industry: 'Private Hospitality & Heritage',
    category: 'Brand & Digital',
    services: ['Branding', 'Digital Experience', 'Creative Direction'],
    summary:
      'Tactile burgundy-and-gold identity system, embossed print monograph, and bilingual digital flagship crafted for a premier Saudi heritage hospitality group.',
    image: '/images/work_nukhbat_branding_1797339734370.jpg',
    imageAlt:
      'Nukhbat deep burgundy linen brand dossier embossed with a minimal champagne gold geometric emblem alongside cotton stationery on honed travertine stone',
    accent: 'burgundy',
    marketFocus: 'Riyadh & Jeddah, KSA',
    metrics: [
      { value: '+164%', label: 'Qualified Private Inquiries' },
      { value: '0.8s', label: 'Median Page Load' },
      { value: 'AR / EN', label: 'Bilingual Parity' },
    ],
    challenge:
      'Nukhbat needed an unmistakable brand presence capable of speaking fluently to regional heritage institutions and international architectural partners—moving away from generic luxury clichés toward quiet material authority.',
    approach:
      'Our creative directors crafted a disciplined serif-and-sans typographic identity anchored by deep burgundy cloth, warm stone neutrals, and subtle champagne gold detailing, translated directly into a fast, story-driven Next.js flagship.',
    deliverables: [
      'Visual Identity & Monogram System',
      'Print Monograph & Tactile Stationery Suite',
      'Custom Bilingual Digital Flagship',
      'Private Investor & Media Press Room',
    ],
    architectureHighlights: [
      'True RTL/LTR typographic parity engineered for Arabic and English editorial layouts',
      'Edge-cached high-resolution photography pipeline maintaining sub-second LCP',
      'Structured private inquiry routing directly into the executive relations desk',
    ],
  },
  {
    id: 'rabwatech-growth',
    slug: 'rabwatech-enterprise-analytics-and-growth',
    number: '03',
    title: 'RabwaTech',
    client: 'RabwaTech Systems',
    label: 'Case Study · 2026',
    industry: 'B2B SaaS & Enterprise AI',
    category: 'AI & Automation',
    services: ['Product', 'AI Automation', 'Growth'],
    summary:
      'Enterprise SaaS analytics redesign, grounded AI lead-triage automation, and international technical SEO engine scaling qualified B2B pipeline across KSA and Europe.',
    image: '/images/work_rabwatech_platform_1797339734391.jpg',
    imageAlt:
      'Sleek matte black laptop on a warm travertine stone desk displaying the RabwaTech dark-mode enterprise analytics and growth dashboard',
    accent: 'gold',
    marketFocus: 'Riyadh & Amsterdam',
    metrics: [
      { value: '+142%', label: 'Organic Pipeline (6 mo)' },
      { value: '3.4%', label: 'Demo Conversion Rate' },
      { value: '62%', label: 'Faster Lead Triage' },
    ],
    challenge:
      'RabwaTech had powerful enterprise infrastructure software, but an aging product interface and uncoordinated acquisition channels left sales teams manually qualifying hundreds of noisy inbound requests each month.',
    approach:
      'We redesigned the core executive analytics interface for immediate clarity, deployed a grounded AI qualification pipeline synced to HubSpot, and rebuilt technical SEO across English and Arabic commercial search clusters.',
    deliverables: [
      'Enterprise Analytics UI/UX Overhaul',
      'Grounded AI Lead Triage & CRM Sync',
      'International Technical SEO Architecture',
      'Full-Funnel Attribution & Reporting',
    ],
    architectureHighlights: [
      'Deterministic validation schemas paired with LLM brief extraction and human handoff',
      'Modular design token library accelerating frontend feature releases by 2x',
      'Clean international hreflang and Schema.org architecture across regional markets',
    ],
  },
  {
    id: 'van-dijk-interiors',
    slug: 'van-dijk-interiors-headless-commerce',
    number: '04',
    title: 'Van Dijk Interiors',
    client: 'Van Dijk Architectural Furnishings',
    label: 'Case Study · 2025',
    industry: 'Architectural Design & Retail',
    category: 'Flagship Commerce',
    services: ['Headless Commerce', 'UI/UX Design', 'Technical SEO'],
    summary:
      'Bespoke headless storefront and in-showroom trade configurator translating an Amsterdam architectural furniture house into a high-converting European flagship.',
    image: '/images/work_vandijk_commerce_1797339738461.jpg',
    imageAlt:
      'Van Dijk Interiors Amsterdam canal-side showroom with smoked oak shelving, travertine display plinth, and digital furniture storefront on a tablet',
    accent: 'emerald',
    marketFocus: 'Amsterdam, Netherlands',
    metrics: [
      { value: '+48%', label: 'Checkout Conversion' },
      { value: 'EUR 1.9M', label: 'Year-One Online Sales' },
      { value: '98 / 100', label: 'Core Web Vitals' },
    ],
    challenge:
      'Van Dijk Interiors’ canal-side Amsterdam showroom drew architects from across Northern Europe, yet their legacy storefront suffered from slow catalog browsing, rigid checkout flows, and zero visibility for trade pricing.',
    approach:
      'We built a calm headless commerce platform pairing gallery-grade spatial photography with instant material filtering, authenticated architect trade accounts, and seamless iDEAL, SEPA, and multi-currency checkout.',
    deliverables: [
      'Headless Storefront UX & Art Direction',
      'Architect Trade Portal & Quote Builder',
      'Multi-Currency EU Checkout (iDEAL / SEPA)',
      'Product Schema & Performance Engineering',
    ],
    architectureHighlights: [
      'Sub-second catalog filtering across 1,200+ bespoke material and dimension variants',
      'Real-time ERP stock synchronization between the Amsterdam showroom and online store',
      'Automated Product and Offer JSON-LD structured data for organic European discovery',
    ],
  },
];

export const AI_WORKFLOW_BLUEPRINTS: AIWorkflowBlueprint[] = [
  {
    id: 'lead-qualification',
    title: 'Intelligent Lead Management',
    subtitle: 'Automated intake, enrichment, and priority routing',
    summary:
      'Capture inbound project inquiries across web forms and email, extract structured scope details, and route qualified opportunities directly into your CRM with tailored brief summaries.',
    nodes: [
      { step: '01', label: 'Inbound Inquiry', detail: 'Web form, email, or WhatsApp intake' },
      { step: '02', label: 'AI Scope Triage', detail: 'Extracts budget, timeline & service fit' },
      { step: '03', label: 'CRM Enrichment', detail: 'Syncs structured profile & regional desk' },
      { step: '04', label: 'Partner Handoff', detail: 'Instant executive brief & call scheduling' },
    ],
    practicalUseCases: [
      'B2B agencies and consultancies qualifying cross-border inquiries',
      'Real estate and hospitality teams routing regional prospects',
      'Eliminating manual spreadsheet entry between forms and CRM',
    ],
  },
  {
    id: 'ai-support',
    title: 'AI Customer Support',
    subtitle: 'Grounded multilingual assistance with clean escalation',
    summary:
      'Deploy domain-grounded support agents trained strictly on your verified documentation, policies, and product catalog—resolving routine questions while escalating nuanced requests to your team.',
    nodes: [
      { step: '01', label: 'Client Question', detail: 'Website widget, portal, or helpdesk' },
      { step: '02', label: 'Knowledge Retrieval', detail: 'Queries verified policies & docs only' },
      { step: '03', label: 'Grounded Response', detail: 'Clear, accurate multilingual reply' },
      { step: '04', label: 'Human Escalation', detail: 'Transfers full context when needed' },
    ],
    practicalUseCases: [
      '24/7 bilingual English, Arabic, and Dutch customer assistance',
      'Order status, onboarding guidance, and technical FAQ resolution',
      'Reducing repetitive support queue volume without robotic scripts',
    ],
  },
  {
    id: 'workflow-automation',
    title: 'Business Process Automation',
    subtitle: 'Connected operational tools with zero manual copy-paste',
    summary:
      'Bridge ERP, invoicing, project management, and internal reporting through reliable event-driven automations that run quietly in the background.',
    nodes: [
      { step: '01', label: 'Trigger Event', detail: 'Contract signed or order confirmed' },
      { step: '02', label: 'Validation Layer', detail: 'Checks business rules & permissions' },
      { step: '03', label: 'System Sync', detail: 'Updates billing, workspace & notifications' },
      { step: '04', label: 'Audit Summary', detail: 'Logs completion for operational clarity' },
    ],
    practicalUseCases: [
      'Automated client onboarding, workspace creation, and invoicing triggers',
      'Structured document parsing and weekly management digests',
      'Synchronizing e-commerce inventory with accounting platforms',
    ],
  },
  {
    id: 'custom-agents',
    title: 'Custom AI Agents',
    subtitle: 'Bespoke domain agents engineered for internal teams',
    summary:
      'Purpose-built AI assistants integrated directly into your internal portals to synthesize reports, draft structured proposals, and surface operational insights securely.',
    nodes: [
      { step: '01', label: 'Team Prompt', detail: 'Structured request in internal portal' },
      { step: '02', label: 'Tool Orchestration', detail: 'Reads approved internal APIs & records' },
      { step: '03', label: 'Synthesis Engine', detail: 'Produces structured brief or analysis' },
      { step: '04', label: 'Human Approval', detail: 'Reviewed and published by team lead' },
    ],
    practicalUseCases: [
      'Proposal and RFP research synthesis from approved knowledge bases',
      'Executive summary generation across operational databases',
      'Compliance-aware internal research workflows with access controls',
    ],
  },
];

export const AI_CAPABILITY_LIST = [
  'Custom AI Agents',
  'Intelligent Chatbots',
  'AI Customer Support',
  'Workflow Automation',
  'Lead Qualification',
  'Business Process Automation',
  'AI Integrations',
  'Tailored AI Solutions',
];

export const WHY_LUBB_PILLARS = [
  {
    number: '01',
    title: 'Integrated Capabilities',
    description:
      'Brand strategy, custom engineering, AI automation, and search growth operate inside one cohesive team—eliminating fragmented handoffs between disconnected vendors.',
  },
  {
    number: '02',
    title: 'Tailored Solutions',
    description:
      'Every architecture is designed around your business model, regional audience, and operational priorities rather than forced into rigid templates.',
  },
  {
    number: '03',
    title: 'Creative Excellence',
    description:
      'Editorial art direction and disciplined typography elevate how clients, investors, and partners perceive your organization from the first interaction.',
  },
  {
    number: '04',
    title: 'Modern Technology',
    description:
      'Clean, maintainable full-stack engineering built on proven contemporary frameworks that keep performance fast and future expansion straightforward.',
  },
  {
    number: '05',
    title: 'Intelligent Automation',
    description:
      'Applied AI workflows and practical integrations designed to reduce operational overhead, accelerate response times, and connect business tools cleanly.',
  },
  {
    number: '06',
    title: 'Scalable Infrastructure',
    description:
      'Resilient cloud hosting, security hardening, and clean domain governance built to support growth across Saudi Arabia, Europe, and global markets.',
  },
  {
    number: '07',
    title: 'Long-Term Partnership',
    description:
      'We work as an embedded digital partner focused on compounding commercial impact rather than short-term transactional delivery.',
  },
  {
    number: '08',
    title: 'Ongoing Support',
    description:
      'Dedicated technical stewardship, iterative optimization, and responsive advisory that keep your digital ecosystem evolving alongside your business.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand the business, objectives, challenges, and opportunities.',
    detail:
      'Every engagement starts with structured discovery—auditing your commercial goals, competitive landscape, technical stack, and audience expectations across target markets.',
    keyOutputs: ['Stakeholder & Market Audit', 'Technical & SEO Assessment', 'Scope Alignment'],
  },
  {
    number: '02',
    title: 'Strategize',
    summary: 'Create the right strategy and project roadmap.',
    detail:
      'We translate discovery insights into a clear architectural blueprint: brand positioning, sitemap, technical specifications, automation workflows, and phased delivery milestones.',
    keyOutputs: ['Digital & Brand Blueprint', 'System Architecture Plan', 'Milestone Roadmap'],
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Develop the visual direction and user experience.',
    detail:
      'Our creative directors and UI/UX designers craft expressive visual systems, interactive prototypes, and responsive layouts refined for clarity, accessibility, and conversion.',
    keyOutputs: ['Art Direction & Identity', 'Interactive UI/UX Prototypes', 'Scalable Design System'],
  },
  {
    number: '04',
    title: 'Develop',
    summary: 'Build and integrate the digital solution.',
    detail:
      'Full-stack engineers bring the experience to life using clean TypeScript architectures, custom CMS or web application backends, API integrations, and applied AI workflows.',
    keyOutputs: ['Production Frontend & Backend', 'AI & API Integrations', 'Structured SEO Implementation'],
  },
  {
    number: '05',
    title: 'Launch',
    summary: 'Test, optimize, and deploy.',
    detail:
      'Before going live, every build undergoes cross-device QA, accessibility auditing, Core Web Vitals tuning, security hardening, and seamless production deployment.',
    keyOutputs: ['Cross-Device & Accessibility QA', 'Performance Optimization', 'Zero-Downtime Deployment'],
  },
  {
    number: '06',
    title: 'Evolve',
    summary: 'Support, improve, and continuously optimize.',
    detail:
      'Launch is the starting line. We remain your ongoing digital partner—monitoring performance, refining conversion paths, expanding automation, and scaling infrastructure.',
    keyOutputs: ['Proactive Technical Support', 'Conversion & SEO Iteration', 'Continuous Feature Growth'],
  },
];

export const TECHNOLOGY_CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    summary: 'Expressive, accessible interfaces engineered for fluid motion and Core Web Vitals.',
    technologies: [
      { name: 'React & Next.js', role: 'App Router, server rendering & static generation' },
      { name: 'TypeScript', role: 'Strict end-to-end type safety and maintainability' },
      { name: 'Tailwind CSS', role: 'Systematic, precision-crafted design tokens' },
      { name: 'GSAP & Motion', role: 'Choreographed scroll storytelling and micro-interactions' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    summary: 'Resilient API layers, webhooks, and custom business logic built for scale.',
    technologies: [
      { name: 'Node.js & TypeScript', role: 'High-throughput APIs and server architectures' },
      { name: 'Python & FastAPI', role: 'AI orchestration, data processing & automation services' },
      { name: 'REST & GraphQL', role: 'Cleanly documented internal and third-party integrations' },
      { name: 'Authentication & RBAC', role: 'Secure session management and role-scoped access' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    summary: 'Structured relational and document data layers tailored to workload requirements.',
    technologies: [
      { name: 'PostgreSQL', role: 'Transactional business platforms and relational data' },
      { name: 'Redis', role: 'Low-latency caching, queues, and session performance' },
      { name: 'Vector Search Indexes', role: 'Grounded semantic retrieval for enterprise AI agents' },
      { name: 'Prisma & Drizzle ORM', role: 'Type-safe schema migrations and query reliability' },
    ],
  },
  {
    id: 'cms',
    label: 'CMS',
    summary: 'Structured editorial platforms empowering marketing teams across languages.',
    technologies: [
      { name: 'Sanity & Strapi', role: 'Headless structured content with real-time previews' },
      { name: 'Payload CMS', role: 'TypeScript-native custom CMS and admin backends' },
      { name: 'Multilingual Localization', role: 'Full English, Arabic (RTL), and Dutch content workflows' },
      { name: 'Editorial Governance', role: 'Draft staging, role permissions & scheduled publishing' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud Infrastructure',
    summary: 'Global edge delivery, hardened security, and automated deployment pipelines.',
    technologies: [
      { name: 'Vercel & Cloud Run', role: 'Global edge delivery and auto-scaling web workloads' },
      { name: 'AWS & Google Cloud', role: 'Dedicated cloud environments for custom applications' },
      { name: 'Cloudflare', role: 'DNS governance, WAF protection & edge performance' },
      { name: 'CI/CD Pipelines', role: 'Automated testing, preview environments & safe rollouts' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    summary: 'Applied AI architectures connecting models, company knowledge, and operational tools.',
    technologies: [
      { name: 'Foundation LLM APIs', role: 'Structured reasoning, extraction & multilingual synthesis' },
      { name: 'RAG Knowledge Pipelines', role: 'Grounded retrieval strictly over verified business docs' },
      { name: 'Workflow Orchestrators', role: 'Event-driven CRM, email & back-office automation' },
      { name: 'Guardrails & Evaluation', role: 'Predictable outputs, audit trails & human handoff' },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing & Analytics',
    summary: 'Privacy-respecting measurement, search visibility, and conversion intelligence.',
    technologies: [
      { name: 'Technical SEO & Schema', role: 'JSON-LD structured data, sitemaps & crawl health' },
      { name: 'GA4 & Search Console', role: 'Search demand tracking and funnel attribution' },
      { name: 'Privacy-First Analytics', role: 'GDPR-compliant European & international measurement' },
      { name: 'CRM & Lead Pipelines', role: 'HubSpot, Pipedrive & custom sales handoff integrations' },
    ],
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    summary: 'High-conversion digital storefronts supporting regional payments and fulfillment.',
    technologies: [
      { name: 'Shopify & Headless Commerce', role: 'Bespoke luxury storefronts with reliable checkout' },
      { name: 'Stripe & Regional Gateways', role: 'European (iDEAL/SEPA) & GCC payment readiness' },
      { name: 'Multi-Currency Catalogs', role: 'SAR, EUR, and USD localized pricing experiences' },
      { name: 'ERP & Inventory Sync', role: 'Real-time order and fulfillment automation' },
    ],
  },
];

export interface ClientTestimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  region: string;
  engagement: string;
  impactMetric: string;
  quote: string;
  caseStudySlug: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'mavera-partner',
    author: 'Faisal Al-Harbi',
    role: 'Chief Operating Officer',
    company: 'Mavera Hospitality Group',
    region: 'Riyadh, Saudi Arabia',
    engagement: 'Brand Identity & Booking Operations Platform',
    impactMetric: '76% Hall Occupancy · 1,428 Bookings Managed',
    quote:
      'Before working with LUBB, our venue inquiries, hall calendars, and guest deposits lived across disconnected spreadsheets. Within four months of launching our new identity and custom operations platform, occupancy climbed to 76% and our coordinators reclaimed over 25 hours a week.',
    caseStudySlug: 'mavera-hospitality-platform',
  },
  {
    id: 'nukhbat-partner',
    author: 'Noura Al-Qahtani',
    role: 'Managing Director',
    company: 'Nukhbat Heritage Holdings',
    region: 'Riyadh & Jeddah, KSA',
    engagement: 'Visual Identity & Bilingual Digital Flagship',
    impactMetric: '+164% Qualified Private Inquiries',
    quote:
      'Most agencies divide brand craft from software engineering. LUBB treated our identity system, Arabic-English typography, and web flagship as one unified architecture—delivering a 164% increase in qualified private hospitality inquiries in our first quarter.',
    caseStudySlug: 'nukhbat-brand-and-digital-experience',
  },
  {
    id: 'rabwatech-partner',
    author: 'Bram van der Meer',
    role: 'VP of Product & Growth',
    company: 'RabwaTech Systems',
    region: 'Amsterdam & Riyadh',
    engagement: 'Product UX, AI Lead Triage & Technical SEO',
    impactMetric: '+142% Qualified Organic Pipeline in 6 Months',
    quote:
      'LUBB redesigned our enterprise analytics interface, automated inbound lead triage with grounded AI workflows, and rebuilt our international technical SEO from first principles. Organic pipeline grew 142% in six months without expanding paid acquisition spend.',
    caseStudySlug: 'rabwatech-enterprise-analytics-and-growth',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'integrated-digital-architecture-beyond-disconnected-vendors',
    category: 'Digital Strategy',
    date: 'November 2026',
    readTime: '5 min read',
    title: 'Why Integrated Digital Architecture Outperforms Disconnected Vendors',
    excerpt:
      'How uniting brand direction, custom software engineering, and technical SEO under a single studio eliminates handoff friction and accelerates growth.',
    coverImage: '/images/insight_editorial_cover_1797278131573.jpg',
    coverAlt:
      'Minimalist international agency studio conference room with dark charcoal walls, travertine table, and warm architectural lighting',
    accent: 'emerald',
    author: {
      name: 'Tariq Al-Mansour',
      role: 'Managing Partner, Strategy & Architecture',
    },
    sections: [
      {
        heading: 'The Hidden Cost of Fragmented Execution',
        body: [
          'Ambitious organizations frequently hire separate specialists for branding, web development, SEO, and operational automation. On paper, each partner appears specialized; in practice, strategic intent erodes at every handoff.',
          'Brand guidelines created without technical awareness often translate poorly into responsive component systems. Conversely, websites engineered without search architecture or conversion psychology require expensive rework immediately after launch.',
        ],
      },
      {
        heading: 'Designing Brand, Code, and Automation as One System',
        body: [
          'When creative directors, full-stack architects, and automation engineers collaborate from discovery onward, every design decision reinforces technical speed and commercial clarity.',
          'Typography hierarchies align cleanly with semantic heading structure for search engines. Interactive inquiry flows connect directly to CRM pipelines and AI triage workflows without awkward third-party patches.',
        ],
      },
      {
        heading: 'Compounding Value Over Time',
        body: [
          'An integrated digital partner does not disappear after deployment. With shared context across brand, infrastructure, and analytics, ongoing optimization becomes faster, calmer, and measurably more effective.',
        ],
      },
    ],
  },
  {
    slug: 'practical-ai-automation-for-high-consideration-businesses',
    category: 'AI & Automation',
    date: 'October 2026',
    readTime: '6 min read',
    title: 'Practical AI Automation: Moving Beyond Novelty to Operational Clarity',
    excerpt:
      'A pragmatic blueprint for deploying grounded AI agents, lead qualification pipelines, and human-supervised workflow automation without risking brand trust.',
    coverImage: '/images/insight_ai_workflows_1797339737240.jpg',
    coverAlt:
      'Senior product designers and engineers reviewing architectural workflow wireframes at a smoked oak studio table in natural window light',
    accent: 'gold',
    author: {
      name: 'Sander Bakker',
      role: 'Head of Engineering & Applied AI',
    },
    sections: [
      {
        heading: 'Start With Friction, Not Models',
        body: [
          'Successful AI adoption rarely begins by asking where to place a chatbot. It begins by mapping where high-value teams lose hours to repetitive triage, manual data synchronization, or delayed inquiry responses.',
          'By isolating well-defined bottlenecks—such as multi-channel lead intake or policy-grounded customer support—organizations achieve reliable automation without destabilizing core operations.',
        ],
      },
      {
        heading: 'Grounding, Guardrails, and Human Stewardship',
        body: [
          'Premium brands cannot afford hallucinated answers or unverified promises. Production AI systems must rely on curated knowledge retrieval, deterministic validation schemas, and explicit human escalation paths.',
          'When engineered with restraint, automation stays invisible to the end client—showing up simply as faster response times, sharper briefs, and more attentive service.',
        ],
      },
    ],
  },
  {
    slug: 'international-seo-architecture-saudi-arabia-and-netherlands',
    category: 'Search & Growth',
    date: 'September 2026',
    readTime: '5 min read',
    title: 'International SEO Architecture for Saudi Arabia & European Markets',
    excerpt:
      'Structuring multilingual websites, regional search intent, and technical performance to build durable visibility across Riyadh, Amsterdam, and beyond.',
    coverImage: '/images/insight_global_growth_1797339739073.jpg',
    coverAlt:
      'Golden hour sunlight crossing a contemporary limestone and dark bronze business tower atrium bridging Middle Eastern and European architecture',
    accent: 'burgundy',
    author: {
      name: 'Lina Vermeulen',
      role: 'Director of Search & Growth Systems',
    },
    sections: [
      {
        heading: 'Avoiding Duplicate Location Doorways',
        body: [
          'Expanding across Saudi Arabia and the Netherlands requires genuine localization rather than cloned city pages swapped with keyword placeholders. Search engines reward authoritative, culturally aligned content backed by clean technical signals.',
          'Proper URL architecture, canonical hygiene, structured Schema.org entities, and regional language alignment allow a single authoritative domain to compete cleanly across multiple markets.',
        ],
      },
      {
        heading: 'Technical Excellence as a Ranking Foundation',
        body: [
          'Fast server-rendered pages, disciplined image optimization, clean semantic headings, and mobile-first ergonomics form the durable baseline that supports every content and acquisition initiative.',
        ],
      },
    ],
  },
];

export const INDUSTRIES = [
  {
    title: 'Real Estate & Architecture',
    summary:
      'Editorial brand flagships, interactive property showcases, investor portals, and bilingual inquiry automation.',
  },
  {
    title: 'Hospitality & Luxury Retail',
    summary:
      'Distinctive visual identities, headless e-commerce flagships, booking systems, and high-touch digital storytelling.',
  },
  {
    title: 'Financial & Professional Advisory',
    summary:
      'Authoritative corporate websites, secure client portals, structured thought leadership, and technical SEO.',
  },
  {
    title: 'Technology & B2B SaaS',
    summary:
      'Product positioning, custom web applications, interactive demos, and intelligent lead qualification workflows.',
  },
  {
    title: 'Healthcare & Private Clinics',
    summary:
      'Trust-centered digital experiences, custom appointment platforms, grounded AI patient triage, and accessible UX.',
  },
  {
    title: 'Logistics & Enterprise Operations',
    summary:
      'Operational dashboards, API integration layers, workflow automation, and resilient cloud infrastructure.',
  },
];
