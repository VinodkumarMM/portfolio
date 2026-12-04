'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Layers, Sparkles, FolderGit2 } from 'lucide-react';
import { skillCategories } from '@/data/skills';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const TechnologyUniverseContent = dynamic(
  () => import('@/components/3d/TechnologyUniverse').then((m) => m.TechnologyUniverseContent),
  { ssr: false }
);

export function SkillsUniverseSection() {
  const [selectedId, setSelectedId] = useState(skillCategories[0].id);
  const activeCategory =
    skillCategories.find((c) => c.id === selectedId) ?? skillCategories[0];

  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-void overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Technical Skills — 3D Technology Ecosystem"
          title="A MULTI-STACK ENGINEERING UNIVERSE."
          description="Explore my engineering capabilities across frontend, backend APIs, mobile applications, databases, cloud infrastructure, applied AI, 3D WebGL, and system architecture. Click any constellation node to inspect stack details and real applications."
        />

        {/* Category Quick Selector */}
        <div className="flex flex-wrap gap-2">
          {skillCategories.map((cat) => {
            const active = cat.id === selectedId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                  active
                    ? 'bg-electric/20 border-electric text-cyanGlow shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                    : 'bg-obsidian border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive 3D Technology Universe */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-4 sm:p-5 flex flex-col">
            <div className="flex items-center justify-between px-2 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyanGlow">
                Interactive 3D Ecosystem • Drag to Orbit • Click Node
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                8 Ecosystems • 60+ Technologies
              </span>
            </div>
            <div className="h-[360px] sm:h-[440px] w-full rounded-2xl bg-void/85 border border-slate-800/90 overflow-hidden">
              <SceneViewport
                cameraPosition={[0, 1.4, 7.6]}
                fov={45}
                ariaLabel="Interactive 3D software engineering technology universe"
              >
                <TechnologyUniverseContent
                  categories={skillCategories}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                />
              </SceneViewport>
            </div>
          </div>

          {/* Selected Ecosystem Details */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-full bg-electric/15 border border-electric/30 text-[11px] font-mono text-cyanGlow">
                  {activeCategory.experienceLevelLabel}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {activeCategory.name}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {activeCategory.summary}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-electric" />
                  Technologies &amp; Capabilities
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeCategory.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-midnight border border-slate-800 text-xs font-mono text-sky-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyanGlow" />
                  Practical Applications
                </p>
                <ul className="space-y-1.5">
                  {activeCategory.practicalApplications.map((app) => (
                    <li key={app} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyanGlow mt-1.5 shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <FolderGit2 className="w-3.5 h-3.5 text-violetGlow" />
                Related Portfolio Systems
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeCategory.relatedProjects.map((proj) => (
                  <span
                    key={proj}
                    className="px-2.5 py-1 rounded-md bg-violetGlow/10 border border-violetGlow/30 text-[11px] text-violet-200"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
