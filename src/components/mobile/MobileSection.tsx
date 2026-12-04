'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Smartphone, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';
import type { MobileAppMode } from '@/components/3d/MobileAppScene';

const MobileAppSceneContent = dynamic(
  () => import('@/components/3d/MobileAppScene').then((m) => m.MobileAppSceneContent),
  { ssr: false }
);

const MOBILE_MODES: { id: MobileAppMode; label: string }[] = [
  { id: 'ecommerce', label: 'E-Commerce App' },
  { id: 'travel', label: 'Travel Booking App' },
  { id: 'business', label: 'Business Ops App' },
  { id: 'dashboard', label: 'Mobile Dashboard' },
];

const MOBILE_CAPABILITIES = [
  'Android Applications',
  'iOS Applications',
  'Cross-Platform (React Native & Expo)',
  'Mobile E-Commerce',
  'Travel & Booking Applications',
  'Mobile Operational Dashboards',
  'REST / GraphQL API Integrations',
  'Token & Biometric Auth Systems',
  'Payment Gateway Capabilities',
];

export function MobileSection() {
  const [mode, setMode] = useState<MobileAppMode>('ecommerce');

  return (
    <section id="mobile" className="relative py-24 sm:py-32 bg-void overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="Mobile Application Development"
              title="BUILDING BEYOND THE BROWSER."
              description="Cross-platform Android and iOS experiences engineered with React Native and Expo—connected cleanly to cloud APIs, authentication, real-time dashboards, and payment workflows."
            />

            <div className="flex flex-wrap gap-2">
              {MOBILE_MODES.map((m) => {
                const active = m.id === mode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                      active
                        ? 'bg-electric/20 border-electric text-cyanGlow shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                        : 'bg-obsidian border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MOBILE_CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-2 rounded-xl bg-obsidian/80 border border-slate-800/90 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-electric shrink-0" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] font-mono text-slate-400">
              Note: Interactive 3D smartphone &amp; tablet screens represent conceptual architecture
              demonstrations across E-commerce, Travel, Business, and Dashboard patterns.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-panel rounded-3xl p-4 sm:p-5">
              <div className="flex items-center justify-between px-2 pb-3">
                <span className="font-mono text-xs text-cyanGlow flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  3D Smartphone &amp; Tablet Studio
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  Move cursor to tilt devices
                </span>
              </div>
              <div className="h-[400px] sm:h-[460px] w-full rounded-2xl bg-gradient-to-b from-midnight/50 to-void border border-slate-800 overflow-hidden">
                <SceneViewport
                  cameraPosition={[0, 0, 5.4]}
                  fov={45}
                  ariaLabel="Interactive 3D smartphone and tablet showcase"
                >
                  <MobileAppSceneContent mode={mode} />
                </SceneViewport>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
