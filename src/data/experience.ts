export interface JourneyStage {
  id: string;
  period: string;
  phase: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
  tags: string[];
  editable?: boolean;
}

export const journeyTimeline: JourneyStage[] = [
  {
    id: 'cse-foundation',
    period: '2022 – 2026',
    phase: 'Academic Foundation',
    title: 'B.E. Computer Science & Engineering',
    organization: 'Er. Perumal Manimekalai College of Engineering',
    location: 'Hosur, Tamil Nadu',
    description:
      'Built strong engineering fundamentals across programming in C, Python, algorithms, databases, and software systems while achieving an 8.52 CGPA record.',
    tags: ['Computer Science', 'Problem Solving', 'Systems Thinking'],
    editable: true,
  },
  {
    id: 'ai-cv-projects',
    period: '2023 – 2024',
    phase: 'AI & Computer Vision Engineering',
    title: 'Real-World AI & Software Research',
    organization: 'Independent Engineering & National Hackathons',
    description:
      'Engineered TensorFlow + OpenCV + Flask systems including Cotton Disease Detection (6 classes) and Sign Language Recognition (36 classes), and became an All India Top 20 Finalist at India Sustainability Startathon 2024.',
    tags: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'CNN'],
  },
  {
    id: 'make-vision-intern',
    period: 'Academic Internship',
    phase: 'Industry Immersion',
    title: 'Web Development Intern',
    organization: 'Make Vision',
    location: 'Krishnagiri, Tamil Nadu',
    description:
      'Completed industry web development internship at Make Vision, applying frontend/backend engineering practices in a production setting.',
    tags: ['Web Development', 'Production Workflows'],
    editable: true,
  },
  {
    id: 'fullstack-mobile',
    period: '2024 – 2025',
    phase: 'Full-Stack & Mobile Expansion',
    title: 'Cross-Platform & Database Engineering',
    organization: 'Full-Stack Product Architecture',
    description:
      'Expanded across React, Next.js, TypeScript, Node.js, PostgreSQL, Supabase, MongoDB, Firebase, React Native, Expo, and cloud deployments on AWS, Azure, and Cloudflare.',
    tags: ['Next.js', 'React Native', 'PostgreSQL', 'Cloud'],
  },
  {
    id: 'zeony-founded',
    period: 'Sep 2025 – Present',
    phase: 'Entrepreneurship & Technical Leadership',
    title: 'Founder & Chief Technology Officer (CTO)',
    organization: 'Zeony Technologies',
    location: 'Hosur, India • Global Delivery',
    description:
      'Co-founded Zeony Technologies to bridge ambitious business problems with modern software engineering—leading technical architecture, client delivery, proprietary SaaS products (Drive Logs, Campus Test, Netfra, FWAPMS), and applied AI solutions.',
    tags: ['Founder & CTO', 'SaaS Architecture', 'Enterprise Software', 'AI'],
  },
  {
    id: 'zeony-academy',
    period: '2026 – Present',
    phase: 'Mentorship & Technical Education',
    title: 'Lead Technology Trainer & Internship Mentor',
    organization: 'Zeony Academy & Workshops',
    description:
      'Mentoring students and interns through live project development, Generative AI workflows, Full-Stack Web Engineering, Digital Marketing, and career readiness.',
    tags: ['Mentorship', 'Generative AI', 'Full-Stack Training', 'Workshops'],
  },
];

export const engineeringProcessStages = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Understanding client requirements, business workflows, users, constraints, and measurable objectives before writing code.',
    deliverable: 'Requirement Blueprint & Scope',
  },
  {
    number: '02',
    title: 'Architecture',
    description:
      'Selecting suitable technologies, designing system architecture, planning database schemas, and defining secure application workflows.',
    deliverable: 'System & DB Architecture',
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description:
      'Designing intuitive, user-friendly interfaces, clear visual hierarchies, and interactive prototypes validated with stakeholders.',
    deliverable: 'Interactive UI System',
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Building clean frontend, backend services, databases, APIs, AI integrations, and core business logic in iterative sprints.',
    deliverable: 'Full-Stack Codebase',
  },
  {
    number: '05',
    title: 'Testing',
    description:
      'Debugging edge cases, validating end-to-end workflows, verifying security boundaries, and optimizing application performance.',
    deliverable: 'Verified QA Release',
  },
  {
    number: '06',
    title: 'Deployment',
    description:
      'Cloud deployment, domain & DNS configuration, SSL provisioning, production environment setup, and live launch.',
    deliverable: 'Live Production System',
  },
  {
    number: '07',
    title: 'Maintenance',
    description:
      'Continuous improvements, security updates, uptime telemetry monitoring, and ongoing engineering support.',
    deliverable: 'Long-Term Evolution',
  },
];
