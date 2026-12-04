import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { profile } from '@/data/profile';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/footer/Footer';
import { BackToTop } from '@/components/navigation/BackToTop';
import { Preloader } from '@/components/ui/Preloader';
import { CursorGlow } from '@/components/ui/CursorGlow';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinodkumarmm.dev';

export const viewport: Viewport = {
  themeColor: '#03050a',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vinod Kumar M M | Founder & CTO | Full-Stack Engineer | Zeony Technologies',
    template: '%s | Vinod Kumar M M',
  },
  description:
    'Explore the portfolio of Vinod Kumar M M, Founder & CTO of Zeony Technologies. Discover enterprise software, SaaS products, full-stack development, mobile applications, AI solutions, and technology training.',
  keywords: [
    'Vinod Kumar M M',
    'Zeony Technologies',
    'Founder and CTO',
    'Full-Stack Software Engineer',
    'SaaS Architect',
    '3D Web Developer',
    'Drive Logs',
    'Campus Test',
    'Netfra',
    'FWAPMS',
    'Hosur Software Company',
  ],
  authors: [{ name: profile.fullName, url: profile.linkedinUrl }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Vinod Kumar M M — Founder & CTO Portfolio',
    title: 'Vinod Kumar M M | Founder & CTO | Full-Stack Engineer | Zeony Technologies',
    description:
      'Building ideas into intelligent digital reality. SaaS platforms, custom enterprise software, mobile apps, applied AI, and interactive 3D web engineering.',
    images: [
      {
        url: '/images/vinod-zeony.jpg',
        width: 800,
        height: 800,
        alt: 'Vinod Kumar M M — Founder & CTO of Zeony Technologies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vinod Kumar M M | Founder & CTO — Zeony Technologies',
    description:
      'Founder & CTO of Zeony Technologies. SaaS platforms, enterprise software, mobile apps, applied AI, and technology mentorship.',
    images: ['/images/vinod-zeony.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: 'Founder & Chief Technology Officer (CTO)',
    worksFor: {
      '@type': 'Organization',
      name: profile.companyName,
      url: profile.companyWebsite,
    },
    url: siteUrl,
    email: profile.email,
    sameAs: [profile.linkedinUrl, profile.companyWebsite],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hosur',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: profile.companyName,
    url: profile.companyWebsite,
    founder: {
      '@type': 'Person',
      name: profile.fullName,
    },
    telephone: profile.companyPhone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'First Floor, Shanthi Complex, No. 4, opp. Bus stand',
      addressLocality: 'Hosur',
      addressRegion: 'Tamil Nadu',
      postalCode: '635109',
      addressCountry: 'IN',
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-void text-slate-100 selection:bg-electric/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Preloader />
        <CursorGlow />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
