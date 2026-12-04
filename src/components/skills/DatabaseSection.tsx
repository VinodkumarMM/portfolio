'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, Database, Lock, Server } from 'lucide-react';
import { appArchitectureFlow, databasePlatforms } from '@/data/skills';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const DatabaseSceneContent = dynamic(
  () => import('@/components/3d/DatabaseScene').then((m) => m.DatabaseSceneContent),
  { ssr: false }
);

export function DatabaseSection() {
  const [selectedDbId, setSelectedDbId] = useState(databasePlatforms[0].id);
  const activeDb =
    databasePlatforms.find((d) => d.id === selectedDbId) ?? databasePlatforms[0];

  return (
    <section id="databases" className="relative py-24 sm:py-32 bg-obsidian overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Database Architecture Showcase"
          title="THE FOUNDATION BEHIND EVERY GREAT APPLICATION."
          description="Great software requires disciplined data modeling, query optimization, authentication boundaries, and cloud persistence—not just polished interfaces."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D Database Infrastructure */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-cyanGlow uppercase tracking-wider flex items-center gap-2">
                <Database className="w-4 h-4" />
                3D Data Layer Cluster
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Click any database engine
              </span>
            </div>
            <div className="h-[320px] sm:h-[360px] w-full rounded-2xl bg-void/85 border border-slate-800 overflow-hidden">
              <SceneViewport
                cameraPosition={[0, 1.8, 6.2]}
                ariaLabel="3D database architecture showcase"
              >
                <DatabaseSceneContent
                  databases={databasePlatforms}
                  selectedId={selectedDbId}
                  onSelect={setSelectedDbId}
                />
              </SceneViewport>
            </div>
          </div>

          {/* Engine Selector & Architecture Role */}
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {databasePlatforms.map((db) => {
                const active = db.id === selectedDbId;
                return (
                  <button
                    key={db.id}
                    type="button"
                    onClick={() => setSelectedDbId(db.id)}
                    className={`rounded-xl p-3.5 text-left border transition-all ${
                      active
                        ? 'glass-panel border-electric/60'
                        : 'bg-void/70 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <p className="font-display text-sm font-bold text-white">{db.name}</p>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5 truncate">
                      {db.kind}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] text-cyanGlow uppercase tracking-wider">
                    {activeDb.kind}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                    {activeDb.name}
                  </h3>
                </div>
                <Lock className="w-5 h-5 text-electric" />
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeDb.roleInArchitecture}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeDb.bestFor.map((useCase) => (
                  <span
                    key={useCase}
                    className="px-2.5 py-1 rounded-lg bg-void border border-slate-800 text-xs font-mono text-sky-200"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* End-to-End Application Architecture Flow */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <Server className="w-5 h-5 text-cyanGlow" />
              Full-Stack Data &amp; Request Pipeline
            </h3>
            <span className="font-mono text-xs text-slate-400">
              Frontend → API → Auth → Database → Cloud Storage → Deployment
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {appArchitectureFlow.map((node, idx) => (
              <div
                key={node.step}
                className="relative rounded-2xl bg-void/80 border border-slate-800/90 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-electric">{node.step}</span>
                    {idx < appArchitectureFlow.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden lg:block" />
                    )}
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-white">{node.label}</p>
                  <p className="text-[11px] font-mono text-cyanGlow mt-1">{node.tech}</p>
                </div>
                <p className="mt-2 text-[11px] text-slate-400 leading-snug">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
