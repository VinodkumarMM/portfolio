'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Boxes, CheckCircle2 } from 'lucide-react';
import { saasArchitectureLayers } from '@/data/training';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const SaaSArchitectureSceneContent = dynamic(
  () =>
    import('@/components/3d/SaaSArchitectureScene').then(
      (m) => m.SaaSArchitectureSceneContent
    ),
  { ssr: false }
);

const BUSINESS_SYSTEMS = [
  'Enterprise Dashboards',
  'ERP Systems',
  'CRM Systems',
  'College Management Systems',
  'Examination Platforms',
  'Appointment Management',
  'Inventory Management',
  'Booking Systems',
  'Workflow Automation',
  'Multi-User Applications',
  'Role-Based Access Systems',
  'Subscription SaaS Platforms',
  'Admin Panels',
  'Business Analytics',
  'Custom APIs',
];

export function SaaSSection() {
  const [selectedLayerId, setSelectedLayerId] = useState(saasArchitectureLayers[0].id);
  const activeLayer =
    saasArchitectureLayers.find((l) => l.id === selectedLayerId) ?? saasArchitectureLayers[0];

  return (
    <section id="saas" className="relative py-24 sm:py-32 bg-obsidian overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Custom Software & SaaS Engineering"
          title="I DON'T JUST BUILD WEBSITES. I BUILD COMPLETE BUSINESS SYSTEMS."
          description="From multi-tenant SaaS products to custom institutional ERPs and automated operational suites, every layer is architected for reliability, role security, and clarity."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Interactive SaaS Stack */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-cyanGlow flex items-center gap-2">
                <Boxes className="w-4 h-4" />
                3D SaaS Architecture Stack
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Click any layer slab
              </span>
            </div>
            <div className="h-[360px] sm:h-[420px] w-full rounded-2xl bg-void/85 border border-slate-800 overflow-hidden">
              <SceneViewport
                cameraPosition={[0.6, 0.3, 6.2]}
                ariaLabel="Interactive 3D SaaS architecture stack"
              >
                <SaaSArchitectureSceneContent
                  layers={saasArchitectureLayers}
                  selectedId={selectedLayerId}
                  onSelect={setSelectedLayerId}
                />
              </SceneViewport>
            </div>
          </div>

          {/* Layer Detail + Business Capabilities */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel rounded-3xl p-6 space-y-4 border-electric/35">
              <div className="flex flex-wrap gap-1.5">
                {saasArchitectureLayers.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all ${
                      layer.id === selectedLayerId
                        ? 'bg-electric/20 border-electric text-cyanGlow'
                        : 'bg-void border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {layer.title}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <p className="font-mono text-[11px] text-cyanGlow uppercase tracking-wider">
                  {activeLayer.subtitle}
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                  {activeLayer.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {activeLayer.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeLayer.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md bg-midnight border border-slate-800 text-xs font-mono text-sky-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-void/70 border border-slate-800/90 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
                Business &amp; Enterprise Systems Engineered
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {BUSINESS_SYSTEMS.map((sys) => (
                  <div
                    key={sys}
                    className="flex items-center gap-1.5 text-xs text-slate-200 py-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-electric shrink-0" />
                    <span>{sys}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
