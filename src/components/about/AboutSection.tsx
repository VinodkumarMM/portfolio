'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const AboutSceneContent = dynamic(
  () => import('@/components/3d/AboutScene').then((m) => m.AboutSceneContent),
  { ssr: false }
);

const EVOLUTION_STAGES = [
  {
    step: '01',
    title: 'Computer Science & Engineering',
    detail: 'Foundation in algorithms, C, Python, software fundamentals, and problem-solving.',
  },
  {
    step: '02',
    title: 'Learning Programming & Software Development',
    detail: 'Moving from syntax exercises to clean architecture, debugging, and database modeling.',
  },
  {
    step: '03',
    title: 'Building Real-World AI & Software Projects',
    detail: 'Developing Cotton Disease Detection & Sign Language Recognition with TensorFlow, OpenCV, and Flask.',
  },
  {
    step: '04',
    title: 'Exploring Full-Stack & Mobile Development',
    detail: 'Mastering React, Next.js, TypeScript, Node.js, React Native, PostgreSQL, and cloud hosting.',
  },
  {
    step: '05',
    title: 'Founding Zeony Technologies',
    detail: 'Establishing a technology engineering company to turn business ideas into production software.',
  },
  {
    step: '06',
    title: 'Building Custom Software, SaaS & Mentoring Developers',
    detail: 'Leading Drive Logs, Campus Test, Netfra, FWAPMS, client platforms, and Zeony Academy cohorts.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.about-stage-card', {
        scrollTrigger: {
          trigger: '.about-timeline-wrap',
          start: 'top 78%',
        },
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32 bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Portrait & Founder Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <SectionHeader
              eyebrow="About Vinod Kumar M M"
              title={profile.aboutHeading}
            />

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center glass-panel rounded-3xl p-6">
              <div className="sm:col-span-5">
                <div className="relative aspect-[4/4.4] rounded-2xl overflow-hidden bg-gradient-to-b from-midnight via-slate-900 to-void border border-electric/35 shadow-[0_0_40px_rgba(56,189,248,0.18)]">
                  <Image
                    src={profile.portraitImage}
                    alt="Vinod Kumar M M, Founder and CTO of Zeony Technologies"
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/80 to-transparent p-3">
                    <p className="text-xs font-bold text-white">{profile.fullName}</p>
                    <p className="text-[10px] font-mono text-cyanGlow">Founder &amp; CTO — Zeony</p>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 space-y-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {profile.aboutParagraphs.slice(0, 4).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <div className="pt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-void/70 border border-slate-800 px-3 py-1 rounded-full">
                    <MapPin className="w-3.5 h-3.5 text-electric" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyanGlow bg-electric/10 border border-electric/30 px-3 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Builder &amp; Mentor
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-slate-300/90 text-sm sm:text-base leading-relaxed">
              {profile.aboutParagraphs.slice(4).map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Professional Highlights */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cyanGlow mb-4">
                Core Professional Pillars
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {profile.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-midnight/60 border border-slate-800/90 px-3.5 py-3 text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 3D Evolution Timeline */}
          <div className="lg:col-span-5 about-timeline-wrap space-y-5">
            <div className="rounded-3xl glass-panel p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-cyanGlow">
                  3D Career Evolution Spine
                </span>
                <span className="font-mono text-[10px] text-slate-400">Click stage to focus</span>
              </div>

              <div className="h-[240px] sm:h-[270px] w-full rounded-2xl bg-void/70 border border-slate-800/90 overflow-hidden mb-5">
                <SceneViewport
                  cameraPosition={[0, 0, 5.8]}
                  ariaLabel="3D career evolution timeline"
                >
                  <AboutSceneContent activeStageIndex={activeStage} />
                </SceneViewport>
              </div>

              <div className="space-y-2.5">
                {EVOLUTION_STAGES.map((stage, idx) => {
                  const active = idx === activeStage;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`about-stage-card w-full text-left rounded-2xl p-3.5 border transition-all ${
                        active
                          ? 'bg-electric/12 border-electric/50 shadow-[0_0_25px_rgba(56,189,248,0.12)]'
                          : 'bg-void/50 border-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
                            active ? 'bg-electric text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="text-sm font-semibold text-white">{stage.title}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400 pl-9 leading-relaxed">
                        {stage.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
