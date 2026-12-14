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
  label: string;
  industry: string;
  category: 'Brand & Digital' | 'Custom Software' | 'AI & Automation' | 'Flagship Commerce';
  services: string[];
  summary: string;
  image: string;
  imageAlt: string;
  accent: 'burgundy' | 'emerald' | 'gold';
  marketFocus: string;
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
  coverImage?: string;
  coverAlt?: string;
  accent: 'emerald' | 'burgundy' | 'gold';
  sampleNotice: string;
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
  url: process.env.APP_URL || 'https://lubb-integrated.example',
  contact: {
    email: 'hello@lubb-integrated.example',
    phoneRiyadh: '+966 (0) 11 000 0000 [Placeholder]',
    phoneAmsterdam: '+31 (0) 20 000 0000 [Placeholder]',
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
    id: 'atelier-meridian',
    slug: 'brand-identity-and-editorial-flagship-concept',
    number: '01',
    title: 'Architectural Brand & Editorial Flagship',
    label: 'Demonstration Study',
    industry: 'Architecture & Private Hospitality',
    category: 'Brand & Digital',
    services: ['Brand Identity', 'Creative Direction', 'Custom Website Development'],
    summary:
      'An editorial brand system and bespoke web flagship uniting tactile print craft with serene interactive architecture for international hospitality developers.',
    image: '/images/work_brand_system_1797278127275.jpg',
    imageAlt: 'Deep burgundy linen lookbook and soft cream blind-debossed stationery with antique gold edging on dark slate',
    accent: 'burgundy',
    marketFocus: 'Saudi Arabia & Europe',
    challenge:
      'Demonstrating how a multidisciplinary hospitality and architectural group can unify tactile identity craft with a fast, multilingual digital flagship without sacrificing editorial restraint.',
    approach:
      'We paired an understated serif-and-sans typographic identity with a modular Next.js editorial showcase, structured around architectural pacing, bilingual readiness, and private investor inquiry flows.',
    deliverables: [
      'Visual Identity & Editorial Guidelines',
      'Bespoke Print & Digital Stationery System',
      'Custom Bilingual Web Flagship Architecture',
      'Private Inquiry & Press Room Experience',
    ],
    architectureHighlights: [
      'Modular editorial grid system engineered for large-format architectural photography',
      'Zero-bloat performance budget with semantic Schema.org metadata',
      'Seamless RTL/LTR typographic parity across regional editions',
    ],
  },
  {
    id: 'executive-operations-suite',
    slug: 'enterprise-web-platform-and-analytics-concept',
    number: '02',
    title: 'Executive Operations & Portfolio Platform',
    label: 'Demonstration Study',
    industry: 'Real Estate & Enterprise Advisory',
    category: 'Custom Software',
    services: ['Custom Software', 'UI/UX Design', 'API Integrations'],
    summary:
      'A custom dark-mode operational workspace consolidating project milestones, capital allocation, and executive reporting into one calm, high-clarity interface.',
    image: '/images/work_enterprise_platform_1797278129022.jpg',
    imageAlt: 'Frameless minimalist monitor on dark basalt stone displaying a dark emerald and antique gold executive interface',
    accent: 'emerald',
    marketFocus: 'Netherlands & GCC',
    challenge:
      'Enterprise leadership teams often struggle with fragmented spreadsheets and cluttered BI dashboards that obscure milestone health and resource decisions.',
    approach:
      'Designed as a demonstration of LUBB’s custom application engineering: role-scoped executive dashboards, real-time API synchronization, and calm typographic hierarchy built for daily operational clarity.',
    deliverables: [
      'Information Architecture & Role-Based UX',
      'Custom Web Application Frontend & API Layer',
      'Interactive Resource & Milestone Views',
      'Automated Reporting & Document Exports',
    ],
    architectureHighlights: [
      'Type-safe full-stack architecture with granular role-based access patterns',
      'Tabular data visualization built for immediate executive scanning',
      'Resilient webhook & ERP integration architecture',
    ],
  },
  {
    id: 'intelligent-orchestration-core',
    slug: 'ai-agent-and-workflow-automation-concept',
    number: '03',
    title: 'Intelligent Lead & Operations Orchestration',
    label: 'Demonstration Study',
    industry: 'B2B Services & Commercial Operations',
    category: 'AI & Automation',
    services: ['Custom AI Agents', 'Workflow Automation', 'CRM Integration'],
    summary:
      'An applied AI and process automation blueprint connecting multi-channel inquiry intake, structured lead qualification, and human-approved CRM routing.',
    image: '/images/work_ai_orchestration_1797278129967.jpg',
    imageAlt: 'Matte black prisms and brushed antique gold spheres linked by luminous emerald optical fibers in a dark studio',
    accent: 'gold',
    marketFocus: 'International B2B',
    challenge:
      'High-consideration service organizations lose momentum when inbound inquiries sit uncategorized across email, web forms, and messaging channels.',
    approach:
      'This concept demonstrates LUBB’s practical AI architecture: grounding an intake agent in verified service criteria, enriching company context, routing qualified briefs to the right regional lead, and preserving human review at every decision gate.',
    deliverables: [
      'Domain-Grounded AI Intake & Triage Agent',
      'Automated CRM Enrichment & Routing Pipeline',
      'Structured Brief Summarization Workflow',
      'Audit Trail & Human Escalation Controls',
    ],
    architectureHighlights: [
      'Deterministic validation rules paired with structured LLM extraction',
      'Zero-leak data handling with explicit human-in-the-loop escalation',
      'Event-driven webhooks bridging forms, CRM, and team notifications',
    ],
  },
  {
    id: 'architectural-commerce-pavilion',
    slug: 'luxury-digital-flagship-and-commerce-concept',
    number: '04',
    title: 'Curated Digital Commerce & Spatial Showcase',
    label: 'Demonstration Study',
    industry: 'Luxury Retail & Contemporary Design',
    category: 'Flagship Commerce',
    services: ['E-commerce Development', 'Technical SEO', 'Digital Infrastructure'],
    summary:
      'A serene headless commerce experience designed to translate gallery-grade architectural materiality into an intuitive, high-converting digital storefront.',
    image: '/images/work_digital_flagship_1797278131808.jpg',
    imageAlt: 'Contemporary architectural gallery with soft cream travertine stone, emerald marble columns, and antique gold frames',
    accent: 'emerald',
    marketFocus: 'Saudi Arabia & Netherlands',
    challenge:
      'Luxury and architectural brands frequently struggle to balance atmospheric visual storytelling with the technical speed and clarity required for effortless online conversion.',
    approach:
      'Built around a headless storefront blueprint featuring curated collection storytelling, structured product specification views, international SEO schema, and edge-cached media delivery.',
    deliverables: [
      'Editorial Storefront UX & Visual System',
      'Headless E-commerce & Multi-Currency Architecture',
      'Technical & Product Schema SEO',
      'Edge-Optimized Digital Infrastructure',
    ],
    architectureHighlights: [
      'Sub-second storefront navigation with optimized responsive imagery',
      'Structured Product and Offer JSON-LD for rich international search visibility',
      'Multi-region catalog and localization architecture',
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

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    id: 'slot-01',
    slotLabel: 'Verified Partner Perspective 01',
    sectorFocus: 'Brand Architecture & Digital Flagship',
    regionFocus: 'Saudi Arabia',
    placeholderStatement:
      'Reserved for a verified client testimonial upon engagement completion. LUBB Integrated publishes only authentic, attributed partner statements—never fabricated endorsements.',
  },
  {
    id: 'slot-02',
    slotLabel: 'Verified Partner Perspective 02',
    sectorFocus: 'Custom Web Application & AI Automation',
    regionFocus: 'Netherlands',
    placeholderStatement:
      'Reserved for a verified engineering and automation partner perspective. Genuine client quotes, roles, and organizations will appear here directly from published case studies.',
  },
  {
    id: 'slot-03',
    slotLabel: 'Verified Partner Perspective 03',
    sectorFocus: 'International SEO & Digital Growth',
    regionFocus: 'International',
    placeholderStatement:
      'Reserved for a verified long-term growth partner statement. Every published endorsement is reviewed and approved directly by the client leadership team.',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'integrated-digital-architecture-beyond-disconnected-vendors',
    category: 'Digital Strategy',
    date: 'Sample Editorial · 2026',
    readTime: '5 min read',
    title: 'Why Integrated Digital Architecture Outperforms Disconnected Vendors',
    excerpt:
      'How uniting brand direction, custom software engineering, and technical SEO under a single studio eliminates handoff friction and accelerates growth.',
    coverImage: '/images/insight_editorial_cover_1797278131573.jpg',
    coverAlt: 'Minimalist international agency studio conference room with dark charcoal walls, travertine table, and emerald glass',
    accent: 'emerald',
    sampleNotice:
      'Sample Editorial Article — Provided as a structured demonstration of LUBB Integrated’s editorial publishing template.',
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
    date: 'Sample Editorial · 2026',
    readTime: '6 min read',
    title: 'Practical AI Automation: Moving Beyond Novelty to Operational Clarity',
    excerpt:
      'A pragmatic blueprint for deploying grounded AI agents, lead qualification pipelines, and human-supervised workflow automation without risking brand trust.',
    accent: 'gold',
    sampleNotice:
      'Sample Editorial Article — Provided as a structured demonstration of LUBB Integrated’s editorial publishing template.',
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
    date: 'Sample Editorial · 2026',
    readTime: '5 min read',
    title: 'International SEO Architecture for Saudi Arabia & European Markets',
    excerpt:
      'Structuring multilingual websites, regional search intent, and technical performance to build durable visibility across Riyadh, Amsterdam, and beyond.',
    accent: 'burgundy',
    sampleNotice:
      'Sample Editorial Article — Provided as a structured demonstration of LUBB Integrated’s editorial publishing template.',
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
