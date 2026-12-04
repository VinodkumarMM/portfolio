'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';
import { SceneViewport } from '@/components/3d/SceneViewport';
import { MagneticButton } from '@/components/ui/MagneticButton';

const HeroSceneContent = dynamic(
  () => import('@/components/3d/HeroScene').then((m) => m.HeroSceneContent),
  { ssr: false }
);

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-void"
    >
      {/* Atmospheric background */}
      <div className="absolute inset-0 bg-cyber-grid opacity-70 pointer-events-none" />
      <div className="absolute -top-40 left-1/4 w-[620px] h-[620px] rounded-full bg-electric/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/5 w-[500px] h-[500px] rounded-full bg-violetGlow/10 blur-[130px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Identity & Editorial Typography */}
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full glass-panel border-electric/30">
              <div className="relative w-6 h-6 rounded-full overflow-hidden border border-cyanGlow/60 bg-slate-900">
                <Image
                  src={profile.portraitImage}
                  alt={profile.fullName}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyanGlow">
                {profile.shortRole}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-violetGlow" />
            </div>

            <div className="hero-stagger space-y-3">
              <p className="font-mono text-xs sm:text-sm tracking-[0.24em] text-slate-400 uppercase">
                {profile.fullName} • {profile.location}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.65rem] font-bold tracking-tight leading-[1.03] text-white">
                BUILDING IDEAS INTO{' '}
                <span className="text-gradient-electric">INTELLIGENT DIGITAL REALITY.</span>
              </h1>
            </div>

            <p className="hero-stagger text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl">
              {profile.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton
                href="#products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cobalt via-electric to-cyanGlow text-slate-950 font-semibold text-sm shadow-[0_0_32px_rgba(56,189,248,0.38)] hover:brightness-110 transition-all"
              >
                Explore My Work
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel border-slate-700/80 hover:border-electric/60 text-white font-medium text-sm transition-all"
              >
                About Me
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-violetGlow/40 bg-violetGlow/10 hover:bg-violetGlow/20 text-violet-200 font-medium text-sm transition-all"
              >
                Let&apos;s Build Something
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            {/* Secondary Company Link & Core Focus Tags */}
            <div className="hero-stagger pt-3 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/80">
              <a
                href={profile.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-cyanGlow hover:text-white transition-colors"
              >
                <span>zeonytechnologies.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <div className="flex flex-wrap gap-2">
                {['SaaS Architecture', 'Enterprise Systems', 'Applied AI', '3D WebGL'].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-1 rounded-md bg-midnight/80 border border-slate-800 text-[11px] font-mono text-slate-300"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right 3D Interactive Core */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[380px] sm:h-[470px] lg:h-[560px] w-full rounded-3xl border border-electric/20 bg-gradient-to-b from-midnight/40 via-obsidian/50 to-void/60 overflow-hidden shadow-[0_0_80px_rgba(37,99,235,0.12)]">
              <SceneViewport
                eager
                cameraPosition={[0, 0.2, 6.7]}
                fov={46}
                ariaLabel="Interactive 3D founder architecture core"
                fallback={
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-28 h-28 rounded-3xl border border-electric/40 bg-electric/10 flex items-center justify-center mb-4">
                      <span className="font-display text-2xl font-bold text-cyanGlow">VK</span>
                    </div>
                    <p className="font-mono text-xs text-slate-400">
                      Founder &amp; CTO Digital Core • SaaS • Cloud • Applied AI
                    </p>
                  </div>
                }
              >
                <HeroSceneContent />
              </SceneViewport>

              {/* Corner telemetry caption */}
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span className="px-2.5 py-1 rounded-full bg-void/80 border border-slate-800">
                  INTERACTIVE 3D CORE • MOVE CURSOR
                </span>
                <span className="hidden sm:inline px-2.5 py-1 rounded-full bg-void/80 border border-slate-800 text-cyanGlow">
                  SYSTEMS // CLOUD // AI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-2 text-slate-400 hover:text-cyanGlow transition-colors"
          >
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
              Scroll to explore the ecosystem
            </span>
            <span className="w-5 h-8 rounded-full border border-slate-700 group-hover:border-cyanGlow flex justify-center pt-1.5">
              <span className="w-1 h-2 rounded-full bg-cyanGlow animate-bounce" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
