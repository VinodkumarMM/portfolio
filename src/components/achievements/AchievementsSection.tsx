'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Award, Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { profile } from '@/data/profile';
import { journeyTimeline } from '@/data/experience';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const AchievementSceneContent = dynamic(
  () => import('@/components/3d/AchievementScene').then((m) => m.AchievementSceneContent),
  { ssr: false }
);

export function AchievementsSection() {
  const [selectedId, setSelectedId] = useState(profile.achievements[0].id);
  const activeAchievement =
    profile.achievements.find((a) => a.id === selectedId) ?? profile.achievements[0];

  return (
    <section id="journey" className="relative py-24 sm:py-32 bg-obsidian overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Education & 3D Achievements Gallery */}
        <div className="space-y-12">
          <SectionHeader
            eyebrow="Education & Verified Achievements"
            title="ACADEMIC FOUNDATION & NATIONAL RECOGNITION."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Education Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-electric/15 border border-electric/35 flex items-center justify-center text-cyanGlow">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cyanGlow">
                      Higher Education
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {profile.education.degree}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-slate-300">
                  <p className="font-semibold text-white">{profile.education.institution}</p>
                  <p className="text-xs font-mono text-slate-400">
                    {profile.education.location} • Cohort: {profile.education.period}
                  </p>
                  <div className="inline-block px-3 py-1 rounded-lg bg-void border border-slate-800 text-xs font-mono text-cyanGlow">
                    Academic CGPA: {profile.education.cgpa}
                  </div>
                </div>

                <p className="text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                  {profile.education.statusNote}
                </p>
              </div>

              {/* Selected Achievement Detail */}
              <div className="glass-panel rounded-3xl p-6 border-amber-400/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-[10px] font-mono text-amber-300">
                    {activeAchievement.badgeCode}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {activeAchievement.category}
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-white">
                  {activeAchievement.title}
                </h4>
                <p className="text-xs font-mono text-cyanGlow">
                  {activeAchievement.organization}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeAchievement.description}
                </p>
              </div>
            </div>

            {/* 3D Achievement Gallery */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyanGlow flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-300" />
                  3D Achievement Gallery
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  Click a 3D plaque to inspect
                </span>
              </div>

              <div className="h-[300px] sm:h-[340px] w-full rounded-2xl bg-void/85 border border-slate-800 overflow-hidden">
                <SceneViewport
                  cameraPosition={[0, 0.2, 5.8]}
                  ariaLabel="3D metallic achievement gallery"
                >
                  <AchievementSceneContent
                    achievements={profile.achievements}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                  />
                </SceneViewport>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {profile.achievements.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-xl p-3 text-left border transition-all ${
                      item.id === selectedId
                        ? 'bg-electric/15 border-electric/50 text-white'
                        : 'bg-void/70 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <p className="font-mono text-[10px] text-amber-300">{item.year}</p>
                    <p className="text-xs font-semibold mt-0.5">{item.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Professional Journey & Experience Chronology */}
        <div className="space-y-10">
          <SectionHeader
            eyebrow="Professional Journey & Experience"
            title="FROM ENGINEERING STUDENT TO FOUNDER & CTO."
            description="Verified chronological progression—from Computer Science fundamentals and Make Vision web internship to founding Zeony Technologies and mentoring developers."
          />

          <div className="relative space-y-5 before:absolute before:left-5 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-electric before:via-violetGlow before:to-transparent">
            {journeyTimeline.map((item) => (
              <div key={item.id} className="relative pl-14 sm:pl-16">
                <div className="absolute left-2 sm:left-3 top-5 w-6 h-6 rounded-full bg-obsidian border-2 border-cyanGlow flex items-center justify-center shadow-[0_0_16px_rgba(0,229,255,0.45)]">
                  <Briefcase className="w-3 h-3 text-cyanGlow" />
                </div>

                <div className="glass-panel rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-cyanGlow uppercase tracking-wider">
                      {item.phase}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-electric" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-sky-300 mt-0.5">
                    {item.organization}
                    {item.location ? ` • ${item.location}` : ''}
                  </p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-void border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
