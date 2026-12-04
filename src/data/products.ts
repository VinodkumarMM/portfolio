export interface ZeonyProduct {
  id: string;
  number: string;
  name: string;
  fullName?: string;
  suiteLabel: string;
  category: string;
  logo: string;
  logoNeedsLightBg?: boolean;
  accentColor: string;
  description: string;
  features: string[];
  architectureModules: { label: string; detail: string }[];
  telemetryPreview: { label: string; value: string }[];
  productUrl: string;
  demoUrl: string;
  environmentType: 'drivelogs' | 'campustest' | 'netfra' | 'fwapms';
}

export const zeonyProducts: ZeonyProduct[] = [
  {
    id: 'drive-logs',
    number: '01',
    name: 'DRIVE LOGS',
    suiteLabel: 'Fleet & Academy Suite',
    category: 'Driving School Management Software',
    logo: '/images/products/drive-logs.png',
    accentColor: '#eab308',
    description:
      'Drive Logs is a comprehensive driving school management platform designed to simplify academy operations, student management, instructor scheduling, fleet tracking, and payments.',
    features: [
      'Student Portal',
      'Instructor Scheduling',
      'Fleet Management',
      'Student Tracking',
      'Payment Management',
      'Administrative Dashboard',
    ],
    architectureModules: [
      { label: 'Booking & Slot Engine', detail: 'Real-time instructor & dual-control vehicle allocation' },
      { label: 'Student Progress Ledger', detail: 'Session logs, attendance milestones, and license readiness' },
      { label: 'Fleet & Maintenance Tracker', detail: 'Vehicle health, fuel logs, and compliance renewals' },
      { label: 'Billing & Receipt Portal', detail: 'Fee installments, payment status, and academy reconciliation' },
    ],
    telemetryPreview: [
      { label: 'Workspace', value: 'Live Cloud Suite' },
      { label: 'Core Modules', value: '6 Integrated Portals' },
      { label: 'Role Access', value: 'Admin • Instructor • Student' },
    ],
    productUrl: 'https://www.zeonytechnologies.com/products',
    demoUrl: 'https://www.zeonytechnologies.com/contact?product=Drive%20Logs',
    environmentType: 'drivelogs',
  },
  {
    id: 'campus-test',
    number: '02',
    name: 'CAMPUS TEST',
    suiteLabel: 'AI Assessment Engine',
    category: 'Online Examination & Assessment Platform',
    logo: '/images/products/campustest.png',
    accentColor: '#38bdf8',
    description:
      'Campus Test is an advanced examination and assessment platform designed for educational institutions, universities, and competitive examinations.',
    features: [
      'Online Examinations',
      'Question Bank Management',
      'AI-Assisted Proctoring',
      'Examination Analytics',
      'Live Results',
      'Assessment Management',
      'Administrative Controls',
    ],
    architectureModules: [
      { label: 'AI Proctoring Guard', detail: 'Tab-focus telemetry, session integrity checks, and audit logs' },
      { label: 'Dynamic Question Banks', detail: 'Topic tagging, randomized paper generation, and multi-format items' },
      { label: 'Evaluation Pipeline', detail: 'Instant automated scoring with live candidate rank analytics' },
      { label: 'Institution Control Plane', detail: 'Batch scheduling, role permissions, and exam hall monitoring' },
    ],
    telemetryPreview: [
      { label: 'Engine', value: 'AI-Assisted Proctoring' },
      { label: 'Delivery', value: 'Timed Concurrent Exams' },
      { label: 'Outputs', value: 'Live Results & Analytics' },
    ],
    productUrl: 'https://www.zeonytechnologies.com/products',
    demoUrl: 'https://www.zeonytechnologies.com/contact?product=Campus%20Test',
    environmentType: 'campustest',
  },
  {
    id: 'netfra',
    number: '03',
    name: 'NETFRA',
    suiteLabel: 'Infrastructure Telemetry',
    category: 'Network Infrastructure Monitoring & IT Asset Management',
    logo: '/images/products/netfra.png',
    accentColor: '#00e5ff',
    description:
      'Netfra is an enterprise-oriented infrastructure monitoring platform designed to visualize network assets, monitor infrastructure health, and manage operational alerts.',
    features: [
      'Real-Time Monitoring',
      'Network Asset Discovery',
      'Infrastructure Telemetry',
      'Alerting System',
      'Uptime Reports',
      'Monitoring Dashboards',
    ],
    architectureModules: [
      { label: 'Topology Discovery', detail: 'Automated mapping of routers, switches, servers, and endpoints' },
      { label: 'Telemetry Ingestion', detail: 'Continuous latency, availability, and resource health polling' },
      { label: 'Incident & Ticket Flow', detail: 'Threshold-based alerting with structured operational triage' },
      { label: 'Uptime & SLA Reporting', detail: 'Historical availability digests for IT operations teams' },
    ],
    telemetryPreview: [
      { label: 'Domain', value: 'IT Assets & Telemetry' },
      { label: 'Visibility', value: 'Topology & Health Graphs' },
      { label: 'Operations', value: 'Alerting & Ticketing' },
    ],
    productUrl: 'https://www.zeonytechnologies.com/products',
    demoUrl: 'https://www.zeonytechnologies.com/contact?product=Netfra',
    environmentType: 'netfra',
  },
  {
    id: 'fwapms',
    number: '04',
    name: 'FWAPMS',
    fullName: 'Faculty Work Assessment and Progression Management System',
    suiteLabel: 'Faculty Progression Suite',
    category: 'Educational Enterprise Software',
    logo: '/images/products/fwapms.png',
    logoNeedsLightBg: true,
    accentColor: '#8b5cf6',
    description:
      'FWAPMS is an academic management and faculty progression platform designed to support institutional appraisal workflows, faculty performance tracking, workload management, and accreditation processes.',
    features: [
      'Role-Based Access Control',
      'Faculty Management',
      'Workload Tracking',
      'Academic Appraisal',
      'Multi-Level Approval Workflows',
      'Institutional Reports',
      'Accreditation Support',
      'Administrative Dashboards',
    ],
    architectureModules: [
      { label: 'Multi-Tier RBAC', detail: 'Faculty, HOD, Dean, and Principal approval views' },
      { label: 'Workload & Activity Matrix', detail: 'Teaching hours, research publications, and mentoring credits' },
      { label: '360° Appraisal Pipeline', detail: 'Structured self-assessment, review comments, and sign-off stages' },
      { label: 'Accreditation Export', detail: 'Audit-ready institutional reports aligned for academic reviews' },
    ],
    telemetryPreview: [
      { label: 'Workflow', value: 'Multi-Level Approvals' },
      { label: 'Compliance', value: 'Accreditation Ready' },
      { label: 'Governance', value: 'Role-Based Access' },
    ],
    productUrl: 'https://www.zeonytechnologies.com/products',
    demoUrl: 'https://www.zeonytechnologies.com/contact?product=FWAPMS',
    environmentType: 'fwapms',
  },
];
