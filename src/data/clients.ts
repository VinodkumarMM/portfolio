export interface ClientTransformation {
  slug: string;
  name: string;
  sector: string;
  logo: string;
  liveUrl: string | null;
  liveUrlNote: string;
  headline: string;
  businessProblem: string;
  solutionDelivered: string;
  verifiedHighlights: string[];
  technologies: string[];
  technologiesVerified: boolean;
  isEditablePlaceholder: boolean;
}

export const clientTransformations: ClientTransformation[] = [
  {
    slug: 'wise-capital',
    name: 'Wise Capital',
    sector: 'Fintech & Capital Markets',
    logo: '/images/clients/wise-capital-logo.png',
    liveUrl: null,
    liveUrlNote: 'Add verified client URL in src/data/clients.ts if publicly available',
    headline: 'Fintech Platform & UI/UX Digital Transformation',
    businessProblem:
      'Needed a high-trust digital financial platform and refined user interface capable of presenting capital services with clarity, security, and modern responsiveness.',
    solutionDelivered:
      'Engineered a fintech web platform and cohesive UI/UX system focused on structured financial workflows, trust-first visual hierarchy, and reliable client interactions.',
    verifiedHighlights: [
      'Featured on Zeony Technologies as a flagship fintech transformation',
      'Client quote on Zeony website: "Exceptional digital transformation."',
    ],
    technologies: ['UI/UX Systems', 'Web Platform Engineering'],
    technologiesVerified: true,
    isEditablePlaceholder: true,
  },
  {
    slug: 'ramamoorthy-nursery',
    name: 'Ramamoorthy Nursery',
    sector: 'Agriculture & Wholesale Commerce',
    logo: '/images/clients/ramamoorthy-nursery-logo.png',
    liveUrl: 'https://ramamoorthynursery.netlify.app/',
    liveUrlNote: 'Verified live website URL',
    headline: 'Web Design & Digital Seedling Catalog',
    businessProblem:
      'As a wholesale provider of greenhouse vegetable and flower seedlings near Hosur, Ramamoorthy Nursery needed an accessible digital presence so growers and customers could browse offerings and connect directly.',
    solutionDelivered:
      'Designed and launched a clean, user-friendly digital catalog and nursery management web experience showcasing seedling varieties and simplifying customer inquiries.',
    verifiedHighlights: [
      'Verified endorsement from Mr. R. Rama Moorthy, Founder & Director',
      'Live deployed web catalog accessible online',
    ],
    technologies: ['Responsive Web Design', 'Digital Product Catalog', 'Netlify Deployment'],
    technologiesVerified: true,
    isEditablePlaceholder: false,
  },
  {
    slug: 'ddrr-clinic',
    name: 'DDRR Clinic',
    sector: 'Healthcare & Physiotherapy',
    logo: '/images/clients/ddrr-logo.jpg',
    liveUrl: 'https://ddrr-clinic.netlify.app/',
    liveUrlNote: 'Verified live website URL',
    headline: 'Healthcare Digital Presence & Appointment Experience',
    businessProblem:
      'DDRR Physiotherapy & General Medicine Clinic required a modern, patient-friendly web presence and streamlined mobile experience to present treatments and improve appointment coordination.',
    solutionDelivered:
      'Built a responsive healthcare digital platform featuring clear treatment information, mobile-first navigation, and streamlined appointment inquiry workflows.',
    verifiedHighlights: [
      'Verified testimonial from Dr. M.S. Devaraj B.P.T, Physiotherapist',
      'Live clinic website deployed on Netlify',
    ],
    technologies: ['Responsive Web Architecture', 'Mobile-First UI/UX', 'Netlify Deployment'],
    technologiesVerified: true,
    isEditablePlaceholder: false,
  },
  {
    slug: 'divya-driving-school',
    name: 'Divya Driving School',
    sector: 'Mobility & Training Academy',
    logo: '/images/clients/divya-driving-logo.jpeg',
    liveUrl: null,
    liveUrlNote: 'Add verified client URL in src/data/clients.ts if applicable',
    headline: 'Driving Academy Digital Operations & Branding',
    businessProblem:
      'Required structured digital workflows to modernize driving school visibility, student coordination, and operational scheduling.',
    solutionDelivered:
      'Partnered through Zeony Technologies to deliver tailored digital presence and academy-oriented workflow capabilities aligned with the Drive Logs ecosystem.',
    verifiedHighlights: [
      'Featured client partner on Zeony Technologies',
      'Editable case study details in src/data/clients.ts',
    ],
    technologies: ['Web Platform', 'Academy Workflow Integration'],
    technologiesVerified: false,
    isEditablePlaceholder: true,
  },
  {
    slug: 'pmc-tech',
    name: 'PMC Tech',
    sector: 'Higher Education & Engineering',
    logo: '/images/clients/pmc.jpg',
    liveUrl: 'https://www.pmctech.org',
    liveUrlNote: 'Official institution portal (Er. Perumal Manimekalai College of Engineering)',
    headline: 'Academic Software & Institutional Digital Engagement',
    businessProblem:
      'Higher education institutions require dependable digital systems for academic workflows, faculty progression tracking, and industry-aligned student technical readiness.',
    solutionDelivered:
      'Collaborated with PMC Tech ecosystem on institutional digital initiatives and academic software capabilities.',
    verifiedHighlights: [
      'Featured institutional partner on Zeony Technologies',
      'Aligned with academic software & training initiatives',
    ],
    technologies: ['Institutional Web & Academic Systems'],
    technologiesVerified: false,
    isEditablePlaceholder: true,
  },
  {
    slug: 'joyson-enterprises',
    name: 'Joyson Enterprises',
    sector: 'Industrial & Commercial Business',
    logo: '/images/clients/joyson.jpeg',
    liveUrl: null,
    liveUrlNote: 'Add verified client URL in src/data/clients.ts if available',
    headline: 'Enterprise Digital Presence & Business Solution',
    businessProblem:
      'Needed a credible digital footprint and structured online presentation tailored to commercial enterprise stakeholders.',
    solutionDelivered:
      'Delivered a tailored digital engagement through Zeony Technologies focused on clarity, brand trust, and business discoverability. (Editable summary — enrich specifics in src/data/clients.ts.)',
    verifiedHighlights: [
      'Verified client partner featured on Zeony Technologies',
      'Placeholder ready for expanded architecture notes',
    ],
    technologies: ['Custom Web Solution (Editable)'],
    technologiesVerified: false,
    isEditablePlaceholder: true,
  },
  {
    slug: 'aumm-cloths',
    name: 'AUMM Cloths',
    sector: 'Retail & Apparel Commerce',
    logo: '/images/clients/aumm-logo.png',
    liveUrl: null,
    liveUrlNote: 'Add verified storefront URL in src/data/clients.ts if available',
    headline: 'Apparel Brand Identity & Digital Commerce Experience',
    businessProblem:
      'Required an engaging digital identity and showcase to present apparel collections to modern retail shoppers.',
    solutionDelivered:
      'Crafted a clean brand-aligned digital experience with structured product presentation. (Editable case study placeholder in src/data/clients.ts.)',
    verifiedHighlights: [
      'Verified client partner featured on Zeony Technologies',
      'Retail & Commerce domain engagement',
    ],
    technologies: ['Brand UI/UX', 'Web Showcase (Editable)'],
    technologiesVerified: false,
    isEditablePlaceholder: true,
  },
  {
    slug: 'happy-sunday-biriyani',
    name: 'Happy Sunday Biriyani',
    sector: 'Food & Hospitality',
    logo: '/images/clients/happy-sunday-biriyani.png',
    liveUrl: null,
    liveUrlNote: 'Add verified web/ordering link in src/data/clients.ts if available',
    headline: 'Hospitality Brand Digital Presence & Customer Reach',
    businessProblem:
      'Needed a vibrant, memorable digital brand experience to showcase menu offerings and connect with local food customers.',
    solutionDelivered:
      'Built a tailored hospitality digital showcase focused on visual appeal, clear brand recall, and customer connection. (Editable case study placeholder in src/data/clients.ts.)',
    verifiedHighlights: [
      'Verified client partner featured on Zeony Technologies',
      'Hospitality digital branding engagement',
    ],
    technologies: ['Digital Branding', 'Web Design (Editable)'],
    technologiesVerified: false,
    isEditablePlaceholder: true,
  },
];
