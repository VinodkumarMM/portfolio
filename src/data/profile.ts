export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: string;
  description: string;
  badgeCode: string;
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  period: string;
  statusNote: string;
  cgpa: string;
  editableNote: string;
}

export const profile = {
  fullName: 'VINOD KUMAR M M',
  shortName: 'Vinod Kumar',
  headline: 'Founder & Chief Technology Officer (CTO) — Zeony Technologies',
  shortRole: 'Founder & CTO @ Zeony Technologies',
  tagline: 'Engineering ideas. Building products. Empowering people.',
  heroHeading: 'BUILDING IDEAS INTO INTELLIGENT DIGITAL REALITY.',
  heroDescription:
    'I architect and build scalable digital products, intelligent SaaS platforms, enterprise software, and immersive web experiences. From an idea to a production-ready application, I turn complex business challenges into technology that works.',
  location: 'Hosur, Tamil Nadu, India',
  // Note: Old residential address from prior resume intentionally omitted for privacy.
  email: 'vinodvk9505@gmail.com',
  companyPhone: '+91 6382654365',
  // Note: Prior academic resume listed +91 6369078291; company contact +91 6382654365 is used publicly.
  companyName: 'Zeony Technologies',
  companyWebsite: 'https://zeonytechnologies.com',
  companyHeadquarters: 'First Floor, Shanthi Complex, No. 4, opp. Bus stand, Hosur, Tamil Nadu 635109',
  linkedinUrl: 'https://www.linkedin.com/in/vinod-kumar-m-m-574459278',
  companyLinkedinUrl: 'https://in.linkedin.com/company/zeony-technologies29',
  companyInstagramUrl: 'https://www.instagram.com/zeony_technologies/',
  companyTwitterUrl: 'https://x.com/zeonytech',
  // Editable placeholder: add your verified personal GitHub profile URL here.
  githubUrl: '',
  githubPlaceholderLabel: 'Add Verified GitHub URL in src/data/profile.ts',
  portraitImage: '/images/vinod-zeony.jpg',
  zeonyLogo: '/images/zeony/zeony-logo.jpg',
  zeonyMark: '/images/zeony/z-logo.jpg',
  roles: [
    'Founder & CTO — Zeony Technologies',
    'Full-Stack Software Developer',
    'Custom Software & SaaS Product Architect',
    'Web & Mobile Application Developer',
    'AI & Generative AI Practitioner',
    '3D Interactive Web Developer',
    'Technology Trainer & Internship Mentor',
    'Digital Marketing & Technology Educator',
  ],
  aboutHeading: 'MORE THAN A DEVELOPER. A BUILDER OF DIGITAL BUSINESSES.',
  aboutParagraphs: [
    'I am Vinod Kumar M M, Founder and Chief Technology Officer of Zeony Technologies.',
    'My journey started with Computer Science and Engineering, where I developed an interest in software development, artificial intelligence, and solving real-world problems through technology.',
    'Over time, I moved beyond learning individual programming languages and began building complete digital solutions — websites, mobile applications, enterprise management systems, custom software, and SaaS platforms.',
    'Today, through Zeony Technologies, I work on transforming business ideas into practical technology products.',
    'My experience covers multiple technology ecosystems, frontend and backend engineering, database architecture, cloud platforms, application deployment, and modern AI-powered solutions.',
    'Apart from software development, I am passionate about sharing knowledge. I mentor students, conduct technical training, and guide interns through practical projects in web development, Generative AI, and digital marketing.',
    'I believe that the best way to learn technology is to build something real.',
  ],
  highlights: [
    'Founder & CTO — Zeony Technologies',
    'Full-Stack Application Development',
    'Custom Enterprise Software Development',
    'SaaS Product Engineering',
    'Mobile Application Development',
    'Database Architecture',
    'Cloud & Deployment',
    'AI & Generative AI',
    'Technical Training & Mentorship',
  ],
  education: {
    degree: 'Bachelor of Engineering (B.E.) in Computer Science and Engineering',
    institution: 'Er. Perumal Manimekalai College of Engineering, Hosur',
    location: 'Hosur, Tamil Nadu, India',
    period: '2022 – 2026',
    statusNote: '2022–2026 B.E. CSE Cohort (update completion status in src/data/profile.ts)',
    cgpa: '8.52 (prior academic transcript)',
    editableNote: 'Editable in src/data/profile.ts once final graduation transcript is confirmed.',
  } satisfies EducationRecord,
  achievements: [
    {
      id: 'startathon-2024',
      title: 'All India Top 20 Finalist',
      organization: 'India Sustainability Startathon 2024',
      year: '2024',
      category: 'National Innovation',
      description:
        'Selected among the Top 20 teams nationwide in the India Sustainability Startathon 2024 for engineering a sustainability-focused technology solution.',
      badgeCode: 'TOP-20 // NATIONAL',
    },
    {
      id: 'christ-symposium',
      title: 'Second Prize — IT Manager Selection Program',
      organization: 'National Level Symposium, CHRIST College, Malur',
      year: 'Academic Record',
      category: 'Technical Leadership',
      description:
        'Awarded Second Prize in the National Level Symposium IT Manager Selection Program conducted by CHRIST College, Malur, evaluating technical leadership, strategy, and problem-solving.',
      badgeCode: '02 // IT MANAGER',
    },
    {
      id: 'vmhs-12th-rank',
      title: 'Second Rank — 12th Standard Board Examinations',
      organization: 'VMHS Shoolagiri',
      year: 'Higher Secondary',
      category: 'Academic Merit',
      description:
        'Secured Second Rank in VMHS Shoolagiri in the 12th Standard Board Examinations.',
      badgeCode: 'RANK-02 // BOARD',
    },
  ] satisfies AchievementItem[],
};
