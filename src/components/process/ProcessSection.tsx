'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { GitBranch } from 'lucide-react';
import { engineeringProcessStages } from '@/data/experience';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const ProcessPipelineSceneContent = dynamic(
  () =>
    import('@/components/3d/ProcessPipelineScene').then(
      (m) => m.ProcessPipelineSceneContent
    ),
  { ssr: false }
);

export function ProcessSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = engineeringProcessStages[activeStage];

  return (
    <section id="process" className="relative py-24 sm:py-32 bg-void overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Development Process — How I Build Products"
          title="FROM BUSINESS PROBLEM TO PRODUCTION-READY PRODUCT."
          description="Every software product follows a disciplined seven-stage engineering lifecycle—ensuring clarity before code, resilient architecture during sprints, and dependable post-launch evolution."
        />

        {/* 3D Animated Product Pipeline */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-cyanGlow flex items-center gap-2">
              <GitBranch className="w-4 h-4" />
              Interactive 3D Engineering Pipeline
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              Active Stage: <strong className="text-white">{current.number} — {current.title}</strong>
            </span>
          </div>

          <div className="h-[220px] sm:h-[260px] w-full rounded-2xl bg-void/85 border border-slate-800 overflow-hidden">
            <SceneViewport
              cameraPosition={[0, 0.3, 6.4]}
              ariaLabel="3D seven-stage software engineering pipeline"
            >
              <ProcessPipelineSceneContent
                stages={engineeringProcessStages}
                activeStage={activeStage}
                onSelect={setActiveStage}
              />
            </SceneViewport>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
            {engineeringProcessStages.map((stage, idx) => {
              const active = idx === activeStage;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`rounded-2xl p-3.5 text-left border transition-all flex flex-col justify-between ${
                    active
                      ? 'bg-electric/15 border-electric text-white shadow-[0_0_24px_rgba(56,189,248,0.18)]'
                      : 'bg-obsidian/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] text-cyanGlow">{stage.number}</span>
                    <p className="font-display text-sm font-bold mt-1">{stage.title}</p>
                  </div>
                  <p className="mt-2 text-[11px] text-slate-400 leading-snug">
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
