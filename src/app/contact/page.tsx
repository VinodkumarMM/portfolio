import React from 'react';
import type { Metadata } from 'next';
import { ContactSection } from '@/components/contact/ContactSection';

export const metadata: Metadata = {
  title: 'Contact Vinod Kumar M M',
  description:
    'Connect with Vinod Kumar M M, Founder & CTO of Zeony Technologies, for SaaS development, custom software, mobile apps, AI solutions, and technical training.',
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      <ContactSection />
    </div>
  );
}
