import React from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/about/AboutSection';
import { ZeonySection } from '@/components/company/ZeonySection';
import { ProductsSection } from '@/components/products/ProductsSection';
import { ClientsSection } from '@/components/projects/ClientsSection';
import { PersonalProjectsSection } from '@/components/projects/PersonalProjectsSection';
import { SkillsUniverseSection } from '@/components/skills/SkillsUniverseSection';
import { DatabaseSection } from '@/components/skills/DatabaseSection';
import { MobileSection } from '@/components/mobile/MobileSection';
import { SaaSSection } from '@/components/saas/SaaSSection';
import { TrainingSection } from '@/components/training/TrainingSection';
import { AchievementsSection } from '@/components/achievements/AchievementsSection';
import { ProcessSection } from '@/components/process/ProcessSection';
import { TestimonialsSection } from '@/components/testimonials/TestimonialsSection';
import { ContactSection } from '@/components/contact/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ZeonySection />
      <ProductsSection />
      <ClientsSection />
      <PersonalProjectsSection />
      <SkillsUniverseSection />
      <DatabaseSection />
      <MobileSection />
      <SaaSSection />
      <TrainingSection />
      <AchievementsSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
