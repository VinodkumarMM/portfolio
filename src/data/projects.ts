export type ProjectCategory =
  | 'All Projects'
  | 'AI & Machine Learning'
  | 'SaaS & Enterprise'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'Computer Vision'
  | 'Custom Software';

export interface PersonalProject {
  slug: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, 'All Projects'>[];
  featured: boolean;
  isConceptualShowcase?: boolean;
  technologies: string[];
  description: string;
  problemStatement: string;
  architectureSummary: string;
  features: string[];
  classesOrSpecs?: string[];
  editableNote?: string;
}

export const projectCategories: ProjectCategory[] = [
  'All Projects',
  'AI & Machine Learning',
  'SaaS & Enterprise',
  'Web Applications',
  'Mobile Applications',
  'Computer Vision',
  'Custom Software',
];

export const personalProjects: PersonalProject[] = [
  {
    slug: 'cotton-disease-detection-ai',
    title: 'Cotton Disease Detection Using AI',
    subtitle: 'Deep Learning Crop Pathology Classifier & Flask Dashboard',
    categories: ['AI & Machine Learning', 'Computer Vision', 'Web Applications'],
    featured: true,
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'SQLite', 'HTML', 'CSS'],
    description:
      'An AI-powered cotton disease detection system that classifies cotton plant diseases from leaf images and provides a user-friendly interface for disease identification and treatment guidance.',
    problemStatement:
      'Manual inspection of cotton crops for foliar diseases and pest damage is slow and error-prone in the field, delaying targeted agricultural intervention.',
    architectureSummary:
      'Image upload and preprocessing via OpenCV, Convolutional Neural Network inference with TensorFlow, Flask REST/template backend serving real-time prediction results, and SQLite persistence for prediction history and treatment lookup.',
    features: [
      'Image classification across six distinct plant health & disease states',
      'Real-time prediction web interface built with Flask',
      'Diagnostic dashboard logging predictions in SQLite',
      'Actionable disease identification and treatment recommendations',
    ],
    classesOrSpecs: [
      'Aphids',
      'Army Worm',
      'Bacterial Blight',
      'Healthy',
      'Powdery Mildew',
      'Target Spot',
    ],
  },
  {
    slug: 'sign-language-recognition-system',
    title: 'Sign Language Recognition System',
    subtitle: 'Real-Time 36-Class Hand Gesture Computer Vision Pipeline',
    categories: ['AI & Machine Learning', 'Computer Vision', 'Web Applications'],
    featured: true,
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'CNN', 'Flask'],
    description:
      'A computer vision-based sign language recognition system designed to identify hand gestures and convert recognized signs into understandable outputs.',
    problemStatement:
      'Communication barriers between sign-language users and non-signers can be bridged with fast, accessible visual gesture translation.',
    architectureSummary:
      'Real-time camera frame capture and ROI preprocessing in OpenCV, multi-class CNN classification trained in TensorFlow across 36 alphanumeric gesture classes, and live inference streaming via Flask.',
    features: [
      'Image-based and live-frame gesture recognition',
      '36 distinct recognition categories',
      'Full numeric coverage (0–9) and alphabet coverage (A–Z)',
      'Real-time prediction interface for immediate output display',
    ],
    classesOrSpecs: ['Numbers 0–9 (10 classes)', 'Letters A–Z (26 classes)', '36 Total Categories'],
  },
  {
    slug: 'fwapms-academic-engineering',
    title: 'Faculty Work Assessment & Progression Management System (FWAPMS)',
    subtitle: 'Institutional Workflow, Appraisal & Accreditation Architecture',
    categories: ['SaaS & Enterprise', 'Custom Software', 'Web Applications'],
    featured: false,
    technologies: ['Full-Stack Architecture', 'Role-Based Access Control', 'PostgreSQL', 'Approval Pipelines'],
    description:
      'Architected an institutional faculty appraisal and progression system supporting workload accounting, multi-level administrative approvals, and accreditation-ready reporting.',
    problemStatement:
      'Academic institutions often manage annual faculty appraisals, workload credits, and accreditation evidence across fragmented spreadsheets.',
    architectureSummary:
      'Role-scoped web portals for Faculty, Department Heads, Deans, and Administration backed by structured relational schemas and deterministic multi-stage approval state transitions.',
    features: [
      'Role-based access control across academic hierarchy',
      'Workload and academic contribution tracking',
      'Multi-level review and approval workflows',
      'Accreditation-ready institutional reporting',
    ],
  },
  {
    slug: 'hotel-room-management-app',
    title: 'Hotel Room Management Application',
    subtitle: 'Hospitality Room Inventory, Check-In & Booking Operations',
    categories: ['Custom Software', 'Web Applications'],
    featured: false,
    technologies: ['Full-Stack Web', 'Relational Database', 'Booking State Management', 'Admin Dashboard'],
    description:
      'Custom hospitality management application engineered to track room availability, guest check-in/check-out lifecycles, room categories, and billing records.',
    problemStatement:
      'Small and mid-sized properties require unified visibility over room occupancy, housekeeping status, and guest reservations without bloated legacy software.',
    architectureSummary:
      'Centralized reservation and room-state engine with intuitive front-desk dashboard views and structured booking history.',
    features: [
      'Live room occupancy & availability status',
      'Guest reservation and check-in/out management',
      'Room tier pricing & billing summary views',
    ],
    editableNote: 'Add specific repository link or stack details in src/data/projects.ts.',
  },
  {
    slug: 'breast-cancer-detection-cbis-ddsm',
    title: 'Breast Cancer Detection using CBIS-DDSM',
    subtitle: 'Medical Imaging Deep Learning Classification Study',
    categories: ['AI & Machine Learning', 'Computer Vision'],
    featured: false,
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'CNN', 'Medical Image Processing'],
    description:
      'Applied computer vision and deep learning classification workflow built around the CBIS-DDSM mammography dataset to assist in identifying benign versus malignant tissue patterns.',
    problemStatement:
      'High-resolution mammography screening analysis benefits from automated feature extraction and computer-aided classification support.',
    architectureSummary:
      'Medical image normalization and ROI preprocessing pipeline paired with CNN feature extraction and binary/lesion classification evaluation.',
    features: [
      'CBIS-DDSM mammogram preprocessing pipeline',
      'Convolutional neural network classification architecture',
      'Structured evaluation workflow for screening support',
    ],
    editableNote: 'Update with specific metrics or paper/repo reference in src/data/projects.ts.',
  },
  {
    slug: 'agriculture-ai-iot-system',
    title: 'Agriculture AI & IoT System',
    subtitle: 'Smart Farming Telemetry & AI Crop Advisory Architecture',
    categories: ['AI & Machine Learning', 'Custom Software'],
    featured: false,
    technologies: ['Python', 'AI Models', 'IoT Sensor Telemetry', 'Dashboard UI'],
    description:
      'Integrated agricultural monitoring concept combining environmental IoT sensor telemetry with AI-driven crop health analysis and actionable field insights.',
    problemStatement:
      'Farmers need unified visibility over soil/environmental telemetry alongside intelligent disease and irrigation guidance.',
    architectureSummary:
      'Sensor data ingestion layer connected to predictive analytics and a farmer-friendly monitoring dashboard.',
    features: [
      'Environmental sensor telemetry integration',
      'AI-driven crop insight and anomaly detection',
      'Unified field status monitoring dashboard',
    ],
    editableNote: 'Add hardware sensor specs or repo link in src/data/projects.ts.',
  },
  {
    slug: 'ai-flaky-test-detective',
    title: 'AI Flaky Test Detective',
    subtitle: 'Intelligent CI Test Failure & Nondeterminism Analyzer',
    categories: ['AI & Machine Learning', 'Custom Software'],
    featured: false,
    technologies: ['Python', 'LLM / AI Analysis', 'CI/CD Logs', 'Developer Tooling'],
    description:
      'Developer productivity tool designed to inspect intermittent test suite failures, cluster recurring failure signatures, and surface likely root causes of flaky tests.',
    problemStatement:
      'Flaky automated tests erode CI confidence and waste engineering hours during code reviews and release pipelines.',
    architectureSummary:
      'Test log parser and pattern clustering engine paired with AI-assisted root-cause summarization for engineering teams.',
    features: [
      'Automated test log parsing & failure clustering',
      'Flakiness pattern detection across repeated runs',
      'AI-assisted root cause explanation for developers',
    ],
    editableNote: 'Add repository URL or stack details in src/data/projects.ts.',
  },
  {
    slug: 'qr-code-generator-scanner',
    title: 'QR Code Generator and Scanner',
    subtitle: 'Fast Cross-Device Encoding & Real-Time Camera Decoding Utility',
    categories: ['Web Applications', 'Custom Software'],
    featured: false,
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Camera / Canvas APIs'],
    description:
      'Lightweight utility web application supporting instant custom QR code generation and real-time camera/image-based QR decoding.',
    problemStatement:
      'Teams and events frequently need frictionless QR encoding and verification without ad-heavy third-party tools.',
    architectureSummary:
      'Client-side encoding and optical decoding pipeline with instant export and validation.',
    features: [
      'Instant URL, text, and payload QR generation',
      'Real-time camera & image QR scanning',
      'Zero-friction browser execution',
    ],
  },
  {
    slug: 'custom-web-applications',
    title: 'Custom Business Web Applications',
    subtitle: 'Full-Stack Portals, Admin Suites & Workflow Platforms',
    categories: ['Web Applications', 'SaaS & Enterprise', 'Custom Software'],
    featured: false,
    technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase'],
    description:
      'End-to-end engineering of custom web applications, multi-role administrative dashboards, and API-driven portals tailored to real business workflows.',
    problemStatement:
      'Off-the-shelf templates rarely match specialized business operations, permissions, and reporting needs.',
    architectureSummary:
      'Type-safe Next.js/React frontends connected to modular Node.js/Python APIs, relational PostgreSQL/Supabase databases, and cloud hosting.',
    features: [
      'Role-based admin & customer portals',
      'Custom REST APIs and database modeling',
      'Production cloud deployment & DNS setup',
    ],
  },
  {
    slug: 'mobile-ecommerce-applications',
    title: 'Mobile E-Commerce Applications',
    subtitle: 'Cross-Platform Retail Storefront, Cart & Payment Architecture',
    categories: ['Mobile Applications', 'SaaS & Enterprise'],
    featured: false,
    isConceptualShowcase: true,
    technologies: ['React Native', 'Expo', 'TypeScript', 'REST APIs', 'Payment Integration'],
    description:
      'Cross-platform Android and iOS mobile commerce application architecture supporting product discovery, cart state synchronization, checkout workflows, and order tracking.',
    problemStatement:
      'Modern retail brands require fast, native-feeling mobile shopping experiences with real-time catalog and order synchronization.',
    architectureSummary:
      'React Native + Expo mobile client integrated with inventory APIs, token authentication, and mobile payment gateway flows.',
    features: [
      'Product catalog filtering & variant selection',
      'Persistent cart & checkout state management',
      'Order tracking & push notification architecture',
    ],
    editableNote:
      'Engineering capability showcase / conceptual demo; add specific live store links in src/data/projects.ts when published.',
  },
  {
    slug: 'travel-booking-applications',
    title: 'Travel & Booking Applications',
    subtitle: 'Mobile Itinerary Discovery, Reservation & Real-Time Availability',
    categories: ['Mobile Applications', 'Custom Software'],
    featured: false,
    isConceptualShowcase: true,
    technologies: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'Maps & Booking APIs'],
    description:
      'Cross-platform travel and booking mobile architecture engineered for destination search, schedule availability, reservation workflows, and digital ticket/itinerary management.',
    problemStatement:
      'Travel and service operators need intuitive mobile booking flows that keep availability, pricing, and customer itineraries synchronized.',
    architectureSummary:
      'Mobile UI built with React Native and Expo backed by transactional reservation APIs and cloud-hosted booking databases.',
    features: [
      'Interactive destination & slot search',
      'Real-time reservation & booking confirmation',
      'Digital itinerary & customer profile dashboard',
    ],
    editableNote:
      'Engineering capability showcase / conceptual demo; add live client app URLs in src/data/projects.ts when published.',
  },
];
