'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import {
  Building2,
  Cloud,
  Cpu,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { ctoResponsibilities, zeonyServices } from '@/data/training';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const CompanySceneContent = dynamic(
  () => import('@/components/3d/CompanyScene').then((m) => m.CompanySceneContent),
  { ssr: false }
);

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Cpu,
  Layers,
  Building2,
  Palette,
  Sparkles,
  Cloud,
  Workflow,
  TrendingUp,
  ShieldCheck,
  GraduationCap,
};

export function ZeonySection() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = zeonyServices[activeServiceIdx];

  return (
    <section id="zeony" className="relative py-24 sm:py-32 bg-void overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-60 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Founder & Company Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="Zeony Technologies — Founder & CTO"
              title="FROM CODE TO COMPANY. FROM IDEAS TO PRODUCTS."
            />

            <div className="space-y-4 text-slate-300 text-base leading-relaxed">
              <p>
                Zeony Technologies is a technology and software engineering company focused on
                building scalable digital solutions, custom enterprise software, mobile
                applications, SaaS products, and modern digital experiences.
              </p>
              <p>
                As Founder and CTO, I lead technical planning, product architecture, development,
                technology decisions, software implementation, and product innovation. Our work
                spans multiple industries, helping organizations transform their operations through
                software.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={profile.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-cobalt to-electric text-white text-sm font-semibold hover:shadow-[0_0_28px_rgba(56,189,248,0.45)] transition-all"
              >
                <div className="relative w-5 h-5 rounded overflow-hidden bg-white">
                  <Image src={profile.zeonyMark} alt="Zeony Logo" fill className="object-cover" />
                </div>
                Visit zeonytechnologies.com
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="font-mono text-xs text-slate-400">
                HQ: Hosur, Tamil Nadu • Global Delivery
              </span>
            </div>
          </div>

          {/* 3D Company Engineering Matrix */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-24 h-7 rounded-lg overflow-hidden bg-white/95 px-2">
                    <Image
                      src={profile.zeonyLogo}
                      alt="Zeony Technologies"
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                </div>
                <span className="font-mono text-[10px] text-cyanGlow uppercase tracking-wider">
                  12 Capability Nodes
                </span>
              </div>

              <div className="h-[260px] w-full rounded-2xl bg-void/80 border border-slate-800 overflow-hidden">
                <SceneViewport
                  cameraPosition={[0, 0.8, 5.6]}
                  ariaLabel="3D Zeony Technologies capability matrix"
                >
                  <CompanySceneContent activeIndex={activeServiceIdx} />
                </SceneViewport>
              </div>

              <div className="mt-4 rounded-xl bg-midnight/80 border border-electric/25 p-3.5">
                <p className="font-mono text-[10px] text-cyanGlow uppercase tracking-wider">
                  Focused Node • {activeService.interactionHint}
                </p>
                <p className="text-sm font-semibold text-white mt-1">{activeService.title}</p>
                <p className="text-xs text-slate-300 mt-1">{activeService.description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTO Responsibilities */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyanGlow">
                Executive Engineering Mandate
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                Responsibilities as Founder &amp; CTO
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Strategy → Architecture → Shipping → Mentorship
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ctoResponsibilities.map((item, idx) => (
              <div
                key={item}
                className="rounded-xl bg-void/70 border border-slate-800/90 px-4 py-3 flex items-center gap-3"
              >
                <span className="font-mono text-xs text-electric">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-sm text-slate-200 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 12-Service Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
                Company Engineering Capabilities
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                Zeony Technologies Service Suite
              </h3>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Hover or click any service to inspect technologies &amp; sync the 3D matrix
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {zeonyServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.iconKey] ?? Globe;
              const isActive = idx === activeServiceIdx;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onClick={() => setActiveServiceIdx(idx)}
                  className={`group rounded-2xl p-5 border transition-all cursor-pointer ${
                    isActive
                      ? 'glass-panel border-electric/55 shadow-[0_0_35px_rgba(56,189,248,0.14)]'
                      : 'bg-obsidian/80 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                        isActive
                          ? 'bg-electric/20 border-electric text-cyanGlow'
                          : 'bg-midnight border-slate-800 text-slate-300 group-hover:text-electric'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <a
                      href={service.zeonyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-cyanGlow"
                    >
                      Zeony Page
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <h4 className="mt-4 font-display text-lg font-bold text-white">
                    {service.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-void/90 border border-slate-800 text-[10px] font-mono text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
