export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  avatar: string;
  category: 'Client Partner' | 'Academy Alumni';
  sourceNote: string;
}

export const verifiedTestimonials: TestimonialItem[] = [
  {
    id: 'ddrr-clinic',
    quote:
      "Zeony Technologies completely transformed our clinic's digital presence with a professional website and a smooth mobile experience. The team was supportive, responsive, and delivered beyond expectations.",
    author: 'Dr. M.S. Devaraj B.P.T',
    role: 'Physiotherapist',
    organization: 'DDRR Clinic',
    avatar: '/images/clients/devaraj.jpg',
    category: 'Client Partner',
    sourceNote: 'Verified testimonial published on zeonytechnologies.com',
  },
  {
    id: 'ramamoorthy-nursery',
    quote:
      'Zeony Technologies helped us bring Ramamoorthy Nursery online with a clean, user-friendly website. Their design showcases our offerings clearly and makes it easy for customers to connect with us.',
    author: 'Mr. R. Rama Moorthy',
    role: 'Founder & Director',
    organization: 'Ramamoorthy Nursery',
    avatar: '/images/clients/ramamoorthy.jpg',
    category: 'Client Partner',
    sourceNote: 'Verified testimonial published on zeonytechnologies.com',
  },
  {
    id: 'wise-capital',
    quote: 'Exceptional digital transformation.',
    author: 'Wise Capital',
    role: 'Client Partner',
    organization: 'Fintech & Capital Markets',
    avatar: '/images/clients/wise-capital-logo.png',
    category: 'Client Partner',
    sourceNote: 'Featured client endorsement on zeonytechnologies.com',
  },
  {
    id: 'priya-zoho',
    quote: "Mentorship here is unmatched. They don't just teach tools, they teach the mindset.",
    author: 'Priya M.',
    role: 'UX Designer at Zoho',
    organization: 'Zeony Academy Alumni',
    avatar: '/images/zeony/z-logo.jpg',
    category: 'Academy Alumni',
    sourceNote: 'Featured alumni story on zeonytechnologies.com/internships',
  },
  {
    id: 'karthik-fullstack',
    quote: 'Building a real-world SaaS product during my internship was the highlight of my resume.',
    author: 'Karthik R.',
    role: 'Fullstack Dev at Startup',
    organization: 'Zeony Academy Alumni',
    avatar: '/images/zeony/z-logo.jpg',
    category: 'Academy Alumni',
    sourceNote: 'Featured alumni story on zeonytechnologies.com/internships',
  },
];
