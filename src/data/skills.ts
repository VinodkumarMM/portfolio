export interface SkillCategory {
  id: string;
  name: string;
  shortLabel: string;
  accentColor: string;
  experienceLevelLabel: string;
  summary: string;
  practicalApplications: string[];
  relatedProjects: string[];
  technologies: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    shortLabel: 'Frontend',
    accentColor: '#38bdf8',
    experienceLevelLabel: 'Production Stack • Core Delivery',
    summary:
      'Building responsive, accessible, high-performance web interfaces and multi-role SaaS dashboards with modern component systems.',
    practicalApplications: [
      'Enterprise admin portals & multi-tenant SaaS interfaces',
      'Client marketing sites, digital catalogs & conversion funnels',
      'Design-system driven responsive web applications',
    ],
    relatedProjects: ['Drive Logs', 'Campus Test', 'FWAPMS', 'Ramamoorthy Nursery', 'DDRR Clinic'],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive UI Development',
    ],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    shortLabel: 'Backend & APIs',
    accentColor: '#00e5ff',
    experienceLevelLabel: 'Systems & API Architecture',
    summary:
      'Designing modular REST APIs, authentication pipelines, role-based access control, and scalable server business logic.',
    practicalApplications: [
      'Multi-role RBAC systems & institutional approval engines',
      'AI model inference backends in Python & Flask/FastAPI',
      'High-throughput Node.js/Express application servers',
    ],
    relatedProjects: ['Netfra', 'FWAPMS', 'Cotton Disease Detection', 'Sign Language Recognition'],
    technologies: [
      'Node.js',
      'Express.js',
      'Python',
      'Flask',
      'FastAPI',
      'REST API Development',
      'Authentication & Authorization',
      'Role-Based Access Control',
      'Full-Stack Application Architecture',
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile Application Development',
    shortLabel: 'Mobile Apps',
    accentColor: '#60a5fa',
    experienceLevelLabel: 'Cross-Platform Engineering',
    summary:
      'Engineering Android and iOS cross-platform applications with unified codebases, mobile API synchronization, and smooth UX.',
    practicalApplications: [
      'Mobile e-commerce storefronts & checkout flows',
      'Travel and booking reservation apps',
      'Operational companion dashboards for business teams',
    ],
    relatedProjects: ['Mobile E-Commerce Applications', 'Travel & Booking Applications', 'Zeony Mobile Suite'],
    technologies: [
      'React Native',
      'Expo',
      'Cross-Platform Mobile Development',
      'Mobile E-commerce Applications',
      'Travel and Booking Applications',
      'Mobile API Integration',
    ],
  },
  {
    id: 'database',
    name: 'Database Technologies',
    shortLabel: 'Databases',
    accentColor: '#8b5cf6',
    experienceLevelLabel: 'Relational & Cloud Data Layers',
    summary:
      'Architecting normalized relational schemas, document collections, real-time sync layers, query optimization, and row-level security.',
    practicalApplications: [
      'Normalized PostgreSQL & MySQL enterprise data modeling',
      'Supabase Auth + PostgreSQL for rapid SaaS shipping',
      'SQLite edge persistence & Firebase/MongoDB reactive stores',
    ],
    relatedProjects: ['Drive Logs', 'Campus Test', 'FWAPMS', 'Cotton Disease Detection'],
    technologies: [
      'Supabase',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Firebase',
      'MongoDB',
      'Database Architecture',
      'Data Modeling',
      'SQL',
      'Database Optimization',
      'Authentication',
      'Data Security',
      'Cloud Database Integration',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & Infrastructure',
    shortLabel: 'Cloud & DevOps',
    accentColor: '#22d3ee',
    experienceLevelLabel: 'Deployment & Reliability',
    summary:
      'Deploying, containerizing, and securing production web applications across cloud providers, edge networks, and CI/CD pipelines.',
    practicalApplications: [
      'Zero-downtime application hosting & DNS/SSL routing',
      'Dockerized microservices & automated CI/CD workflows',
      'Cloud infrastructure architecture across AWS, Azure & Cloudflare',
    ],
    relatedProjects: ['Netfra', 'Zeony Production Deployments', 'Enterprise SaaS Infrastructure'],
    technologies: [
      'Cloudflare',
      'AWS',
      'Microsoft Azure',
      'Docker',
      'CI/CD',
      'Git & GitHub',
      'Cloud Deployment',
      'Application Hosting',
      'Domain & DNS Management',
    ],
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence & ML',
    shortLabel: 'AI & GenAI',
    accentColor: '#a855f7',
    experienceLevelLabel: 'Applied AI & Computer Vision',
    summary:
      'Building real-time computer vision models with TensorFlow/OpenCV and integrating LLMs, RAG pipelines, and generative AI into software products.',
    practicalApplications: [
      'CNN image classification for agriculture & healthcare',
      'Real-time hand gesture recognition pipelines',
      'Enterprise LLM integration, RAG search & prompt engineering',
    ],
    relatedProjects: [
      'Cotton Disease Detection Using AI',
      'Sign Language Recognition System',
      'Breast Cancer Detection (CBIS-DDSM)',
      'AI Flaky Test Detective',
      'Campus Test AI Proctoring',
    ],
    technologies: [
      'Python AI Development',
      'TensorFlow',
      'OpenCV',
      'CNN',
      'Computer Vision',
      'Generative AI',
      'LLM Integration',
      'Prompt Engineering',
      'AI-Powered Applications',
      'Retrieval-Augmented Generation (RAG)',
    ],
  },
  {
    id: '3d',
    name: '3D & Animation Technologies',
    shortLabel: '3D & Motion',
    accentColor: '#38bdf8',
    experienceLevelLabel: 'Interactive WebGL & Motion',
    summary:
      'Crafting interactive Three.js / React Three Fiber 3D web environments paired with GPU-smooth GSAP and Framer Motion choreography.',
    practicalApplications: [
      'Interactive 3D product showcases & brand studios',
      'Scroll-choreographed storytelling timelines',
      'Spatial architecture & network telemetry visualizations',
    ],
    relatedProjects: ['Zeony 3D Studio', 'Vinod Kumar Interactive Portfolio'],
    technologies: [
      'Three.js',
      'WebGL',
      'React Three Fiber',
      'GSAP',
      'Framer Motion',
      'Interactive 3D Web Experiences',
    ],
  },
  {
    id: 'architecture',
    name: 'Software & Product Engineering',
    shortLabel: 'Architecture',
    accentColor: '#06b6d4',
    experienceLevelLabel: 'Founder & CTO Leadership',
    summary:
      'Translating business operations into resilient software systems—from requirement discovery and system design through QA and launch.',
    practicalApplications: [
      'End-to-end SaaS & custom ERP/CRM architecture',
      'Cross-functional engineering leadership & client discovery',
      'System testing, debugging & product engineering mentorship',
    ],
    relatedProjects: ['Zeony Technologies Platform Suite', 'Wise Capital', 'FWAPMS'],
    technologies: [
      'Software Architecture',
      'SaaS Development',
      'Custom Enterprise Software',
      'ERP/CRM Development',
      'API Integration',
      'Testing & Debugging',
      'System Design',
      'UI/UX',
      'Digital Product Engineering',
    ],
  },
];

export interface DatabasePlatform {
  id: string;
  name: string;
  kind: string;
  accentColor: string;
  roleInArchitecture: string;
  bestFor: string[];
}

export const databasePlatforms: DatabasePlatform[] = [
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    kind: 'Enterprise Relational SQL',
    accentColor: '#38bdf8',
    roleInArchitecture:
      'Primary source of truth for transactional business systems, multi-tenant SaaS records, strict relational integrity, and complex analytical queries.',
    bestFor: ['Multi-tenant SaaS', 'ERP & Appraisal Workflows', 'Financial & Audit Logs'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    kind: 'Cloud Postgres + Auth + Storage',
    accentColor: '#10b981',
    roleInArchitecture:
      'Accelerates full-stack delivery by combining managed PostgreSQL with Row-Level Security (RLS), authentication, edge APIs, and object storage.',
    bestFor: ['Rapid SaaS MVPs', 'Role-Based Portals', 'Real-Time Subscriptions'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    kind: 'Structured Relational Database',
    accentColor: '#f59e0b',
    roleInArchitecture:
      'Dependable relational storage engine for classic web applications, booking systems, and high-read operational portals.',
    bestFor: ['Web Portals', 'Booking & Inventory Systems', 'Structured CRUD Apps'],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    kind: 'Embedded Local SQL Engine',
    accentColor: '#60a5fa',
    roleInArchitecture:
      'Zero-configuration embedded relational database ideal for Python/Flask AI utilities, edge nodes, and rapid local prototyping.',
    bestFor: ['Flask AI Dashboards', 'Edge & Desktop Tools', 'Zero-Latency Local Reads'],
  },
  {
    id: 'firebase',
    name: 'Firebase',
    kind: 'Cloud Realtime & Auth Suite',
    accentColor: '#fb923c',
    roleInArchitecture:
      'Real-time cloud document sync, mobile authentication, and instant push/notification integration for web and React Native mobile apps.',
    bestFor: ['Mobile Apps', 'Live Sync Dashboards', 'Fast Auth Onboarding'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    kind: 'Flexible Document Store',
    accentColor: '#34d399',
    roleInArchitecture:
      'Schema-flexible JSON/BSON document database suited for evolving product catalogs, telemetry payloads, and unstructured content pipelines.',
    bestFor: ['Product Catalogs', 'Event & Telemetry Logs', 'Node.js APIs'],
  },
];

export const appArchitectureFlow = [
  { step: '01', label: 'Frontend', tech: 'Next.js / React / React Native', detail: 'Type-safe UI & interactive client state' },
  { step: '02', label: 'Backend API', tech: 'Node.js / FastAPI / Flask', detail: 'Validation, business rules & REST endpoints' },
  { step: '03', label: 'Authentication', tech: 'JWT / RBAC / Supabase Auth', detail: 'Session security & role-scoped permissions' },
  { step: '04', label: 'Database', tech: 'PostgreSQL / MySQL / MongoDB', detail: 'Normalized schemas, indexes & RLS policies' },
  { step: '05', label: 'Cloud Storage', tech: 'S3 / Supabase Storage / CDN', detail: 'Media assets, reports & encrypted backups' },
  { step: '06', label: 'Deployment', tech: 'AWS / Cloudflare / Docker CI/CD', detail: 'SSL, DNS routing & uptime telemetry' },
];
