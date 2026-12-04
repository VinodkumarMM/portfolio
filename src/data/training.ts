export interface ZeonyServiceItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  interactionHint: string;
  zeonyUrl: string;
  iconKey: string;
}

export const ctoResponsibilities: string[] = [
  'Technology Strategy & Architecture',
  'Full-Stack Product Development',
  'Software Engineering & Implementation',
  'SaaS Product Architecture',
  'Database Design & Optimization',
  'Mobile Application Development',
  'Cloud Infrastructure & Deployment',
  'Technical Project Management',
  'Client Requirements & Solution Planning',
  'Product Research & Innovation',
  'Developer Mentoring & Technical Training',
];

export const zeonyServices: ZeonyServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Web Application Development',
    description:
      'High-performance web platforms, corporate sites, and enterprise portals engineered with modern frontend frameworks and resilient backends.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    interactionHint: 'SSR, SEO & interactive 3D web architecture',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Globe',
  },
  {
    id: 'mobile-dev',
    title: 'Mobile Application Development',
    description:
      'Cross-platform Android and iOS applications engineered for responsive touch ergonomics, offline awareness, and unified API integration.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'REST APIs', 'Firebase'],
    interactionHint: 'Unified iOS & Android delivery',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Smartphone',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description:
      'Tailor-made software built from scratch around unique business operations, replacing rigid spreadsheets and fragmented tools.',
    technologies: ['TypeScript', 'Python', 'PostgreSQL', 'FastAPI', 'Docker'],
    interactionHint: 'Bespoke business logic & system integration',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Cpu',
  },
  {
    id: 'saas-dev',
    title: 'SaaS Product Development',
    description:
      'Multi-tenant SaaS engineering from MVP validation to production scale—complete with RBAC, analytics, and subscription-ready foundations.',
    technologies: ['Next.js', 'Supabase', 'PostgreSQL', 'RBAC', 'Cloud Hosting'],
    interactionHint: 'Multi-tenant isolation & scalable workspaces',
    zeonyUrl: 'https://www.zeonytechnologies.com/products',
    iconKey: 'Layers',
  },
  {
    id: 'erp-crm',
    title: 'Enterprise ERP & CRM Solutions',
    description:
      'Operational management suites, faculty progression systems, fleet tracking platforms, and custom institutional approval pipelines.',
    technologies: ['PostgreSQL', 'Node.js', 'Role Permissions', 'Audit Trails'],
    interactionHint: 'End-to-end organizational workflows',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Building2',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design & Branding',
    description:
      'Research-backed product interfaces, accessible design systems, interactive prototypes, and cohesive visual brand identities.',
    technologies: ['Figma', 'Design Tokens', 'Framer Motion', 'WCAG Accessibility'],
    interactionHint: 'Human-centered precision interfaces',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Palette',
  },
  {
    id: 'ai-genai',
    title: 'AI & Generative AI Solutions',
    description:
      'Applied LLM integration, Retrieval-Augmented Generation (RAG), computer vision models, and intelligent assistant workflows.',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'LLMs', 'RAG Pipelines'],
    interactionHint: 'Practical AI grounded in real data',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Sparkles',
  },
  {
    id: 'cloud-deploy',
    title: 'Cloud Solutions & Deployment',
    description:
      'Cloud migrations, containerized CI/CD delivery, DNS/SSL management, and resilient infrastructure across AWS, Azure, and Cloudflare.',
    technologies: ['AWS', 'Microsoft Azure', 'Cloudflare', 'Docker', 'CI/CD'],
    interactionHint: 'Reliable production environments',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Cloud',
  },
  {
    id: 'automation',
    title: 'Workflow Automation',
    description:
      'Connecting third-party APIs, automating repetitive operational handoffs, and building intelligent triggers across business tools.',
    technologies: ['Webhooks', 'Node.js', 'Python Scripts', 'AI Agents'],
    interactionHint: 'Eliminate manual operational bottlenecks',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'Workflow',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Growth Solutions',
    description:
      'Technical SEO, analytics instrumentation, social media strategy, and AI-augmented digital branding that turn traffic into inquiries.',
    technologies: ['Technical SEO', 'Analytics', 'Content Strategy', 'AI Marketing'],
    interactionHint: 'Measurable digital discoverability',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'TrendingUp',
  },
  {
    id: 'maintenance',
    title: 'Software Maintenance & Support',
    description:
      'Ongoing security patching, performance audits, telemetry monitoring, and iterative feature evolution post-launch.',
    technologies: ['Observability', 'Security Audits', 'Dependency Hardening'],
    interactionHint: 'Long-term reliability & SLA mindset',
    zeonyUrl: 'https://www.zeonytechnologies.com/services',
    iconKey: 'ShieldCheck',
  },
  {
    id: 'training-internships',
    title: 'Internships & Technical Training',
    description:
      'Live-project internships, corporate workshops, and university collaborations empowering students to build production-grade software.',
    technologies: ['Git Workflows', 'Code Reviews', 'Live Repos', 'Career Mentorship'],
    interactionHint: 'Bridging academia and industry',
    zeonyUrl: 'https://www.zeonytechnologies.com/internships',
    iconKey: 'GraduationCap',
  },
];

export interface TrainingTrack {
  id: string;
  number: string;
  title: string;
  tagline: string;
  topics: string[];
  outcome: string;
}

export const trainingTracks: TrainingTrack[] = [
  {
    id: 'fullstack-training',
    number: '01',
    title: 'Full-Stack Web Development',
    tagline: 'From semantic fundamentals to deployed cloud applications',
    topics: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Next.js',
      'Node.js',
      'Express',
      'Databases',
      'API Development',
      'Deployment',
    ],
    outcome: 'Ship production-grade full-stack applications with clean REST APIs and live cloud hosting.',
  },
  {
    id: 'genai-training',
    number: '02',
    title: 'Generative AI & AI Tools',
    tagline: 'Applied AI engineering, prompt craft & intelligent automation',
    topics: [
      'Generative AI Fundamentals',
      'Prompt Engineering',
      'AI Content Creation',
      'AI Image Generation',
      'AI Video Generation',
      'LLM Applications',
      'AI-Assisted Development',
      'AI Automation Workflows',
    ],
    outcome: 'Design practical LLM workflows and leverage AI-assisted engineering responsibly.',
  },
  {
    id: 'digital-marketing-training',
    number: '03',
    title: 'Digital Marketing',
    tagline: 'Modern growth channels, brand strategy & AI-powered campaigns',
    topics: [
      'SEO',
      'Social Media Marketing',
      'Content Strategy',
      'Digital Branding',
      'Campaign Management',
      'Marketing Analytics',
      'AI-Powered Marketing',
    ],
    outcome: 'Execute measurable digital campaigns backed by search visibility and analytics.',
  },
  {
    id: 'practical-projects',
    number: '04',
    title: 'Practical Project Development',
    tagline: 'Collaborative engineering workflows modeled on real product teams',
    topics: [
      'Real-World Projects',
      'Git & GitHub',
      'Team Collaboration',
      'Project Architecture',
      'Debugging',
      'Deployment',
      'Portfolio Development',
    ],
    outcome: 'Move beyond tutorial clones into structured, review-driven repository workflows.',
  },
  {
    id: 'internship-mentorship',
    number: '05',
    title: 'Internship & Career Mentorship',
    tagline: 'Industry readiness, code reviews & interview preparation',
    topics: [
      'Live Project Internships',
      'Technical Mentoring',
      'Resume Preparation',
      'Portfolio Development',
      'Interview Preparation',
      'Career Guidance',
    ],
    outcome: 'Graduate with verified project experience, refined portfolios, and technical confidence.',
  },
];

export const saasArchitectureLayers = [
  {
    id: 'ui',
    title: 'User Interface',
    subtitle: 'Web, Tablet & Mobile Clients',
    description:
      'Responsive multi-role portals (Admin, Staff, Customer) built with Next.js, React, TypeScript, and React Native with optimistic UI states.',
    stack: ['Next.js', 'React Native', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'auth',
    title: 'Authentication & RBAC',
    subtitle: 'Identity, Sessions & Permissions',
    description:
      'Secure login, JWT/OAuth session handling, multi-tenant workspace isolation, and granular Role-Based Access Control.',
    stack: ['Supabase Auth', 'JWT', 'RBAC Policies', 'MFA Ready'],
  },
  {
    id: 'api',
    title: 'Backend APIs',
    subtitle: 'Validation & Service Contracts',
    description:
      'Typed REST APIs with Zod schema validation, rate limiting, webhook ingestion, and clean separation of concerns.',
    stack: ['Node.js', 'Express', 'FastAPI', 'Zod Validation'],
  },
  {
    id: 'logic',
    title: 'Business Logic',
    subtitle: 'Domain Workflows & AI Engines',
    description:
      'Approval pipelines, scheduling algorithms, billing states, exam proctoring rules, and LLM/RAG intelligence layers.',
    stack: ['Workflow Engines', 'Python AI', 'State Machines', 'Automation'],
  },
  {
    id: 'db',
    title: 'Database Layer',
    subtitle: 'Transactional & Document Storage',
    description:
      'Indexed relational schemas in PostgreSQL/MySQL, embedded SQLite edge stores, and flexible MongoDB/Firebase document collections.',
    stack: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB'],
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    subtitle: 'Compute, Edge & Containers',
    description:
      'Containerized deployments, automated CI/CD pipelines, Cloudflare edge security, DNS/SSL management, and scalable object storage.',
    stack: ['AWS', 'Microsoft Azure', 'Cloudflare', 'Docker'],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Analytics',
    subtitle: 'Telemetry, Alerts & Business KPIs',
    description:
      'Uptime probing, error logging, audit trails, and executive analytics dashboards providing real-time operational clarity.',
    stack: ['Health Telemetry', 'Alert Pipelines', 'Audit Logs', 'Dashboards'],
  },
];
