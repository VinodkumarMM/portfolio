'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { ExternalLink, GraduationCap, Sparkles } from 'lucide-react';
import { trainingTracks } from '@/data/training';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const LearningSceneContent = dynamic(
  () => import('@/components/3d/LearningScene').then((m) => m.LearningSceneContent),
  { ssr: false }
);

export function TrainingSection() {
  const [activeTrackId, setActiveTrackId] = useState(trainingTracks[0].id);

  return (
    <section id="training" className="relative py-24 sm:py-32 bg-void overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeader
              eyebrow="Training, Teaching & Zeony Academy"
              title="BUILDING DEVELOPERS, NOT JUST DEVELOPING SOFTWARE."
            />
            <div className="space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Beyond building software products, I am passionate about helping students become
                industry-ready developers.
              </p>
              <p>
                Through Zeony Technologies and its training initiatives, I guide students through
                practical learning, real-world development workflows, project building, and
                emerging technologies. My focus is to bridge the gap between academic knowledge and
                actual industry requirements.
              </p>
            </div>
          </div>

          {/* 3D Knowledge Hub */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-4">
              <div className="flex items-center justify-between px-2 pb-2">
                <span className="font-mono text-xs text-cyanGlow flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  3D Learning Environment
                </span>
                <span className="font-mono text-[10px] text-slate-400">6 Skill Constellations</span>
              </div>
              <div className="h-[270px] w-full rounded-2xl bg-void/85 border border-slate-800 overflow-hidden">
                <SceneViewport
                  cameraPosition={[0, 0.2, 6.2]}
                  ariaLabel="3D Zeony Academy learning hub"
                >
                  <LearningSceneContent />
                </SceneViewport>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Training Specializations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {trainingTracks.map((track) => {
            const active = track.id === activeTrackId;
            return (
              <div
                key={track.id}
                onMouseEnter={() => setActiveTrackId(track.id)}
                onClick={() => setActiveTrackId(track.id)}
                className={`rounded-3xl p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'glass-panel border-electric/55 shadow-[0_0_32px_rgba(56,189,248,0.14)]'
                    : 'bg-obsidian/80 border-slate-800/90 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-electric">
                      TRACK {track.number}
                    </span>
                    <Sparkles className="w-4 h-4 text-violetGlow" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {track.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-cyanGlow">{track.tagline}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {track.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-md bg-void/90 border border-slate-800 text-[11px] font-mono text-slate-200"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-5 pt-4 border-t border-slate-800/80 text-xs text-slate-300 leading-relaxed">
                  {track.outcome}
                </p>
              </div>
            );
          })}

          {/* CTA Card */}
          <div className="rounded-3xl p-6 bg-gradient-to-br from-cobalt/25 via-midnight to-violetGlow/20 border border-electric/40 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyanGlow">
                Zeony Academy
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white leading-tight">
                LEARN. BUILD. LAUNCH YOUR CAREER.
              </h3>
              <p className="mt-3 text-sm text-slate-200/90 leading-relaxed">
                Join live-project internships, hands-on bootcamps, and institutional workshops led
                directly by practicing architects.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href="https://www.zeonytechnologies.com/internships"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-gradient-to-r from-cobalt to-electric text-white text-xs font-semibold hover:brightness-110 transition-all"
              >
                Explore Zeony Internships
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.zeonytechnologies.com/training"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl glass-panel border-electric/30 text-white text-xs font-medium hover:border-cyanGlow transition-all"
              >
                Explore Training Programs
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-void/80 border border-slate-700 text-slate-200 text-xs font-medium hover:border-electric transition-all"
              >
                Contact for Workshops
                <span className="font-mono text-cyanGlow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
