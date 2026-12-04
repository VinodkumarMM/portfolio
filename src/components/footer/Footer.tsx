'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ExternalLink, Mail, Linkedin, Github } from 'lucide-react';
import { profile } from '@/data/profile';
import { SceneViewport } from '@/components/3d/SceneViewport';

const FooterGlobeSceneContent = dynamic(
  () => import('@/components/3d/FooterGlobeScene').then((m) => m.FooterGlobeSceneContent),
  { ssr: false }
);

const FOOTER_LINKS = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Zeony Technologies', href: '/#zeony' },
  { label: 'Products', href: '/#products' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Training', href: '/#training' },
  { label: 'Contact', href: '/#contact' },
];

export function Footer() {
  return (
    <footer className="relative bg-obsidian border-t border-slate-800/80 overflow-hidden">
      {/* Subtle 3D Digital Globe Background */}
      <div className="absolute inset-0 opacity-35 pointer-events-none">
        <SceneViewport
          cameraPosition={[0, 0, 6.2]}
          ariaLabel="3D digital network globe backdrop"
          fallback={<div className="w-full h-full bg-void/50" />}
        >
          <FooterGlobeSceneContent />
        </SceneViewport>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-xl font-bold text-white tracking-wide">
              {profile.fullName}
            </p>
            <p className="font-mono text-xs text-cyanGlow">{profile.headline}</p>
            <p className="text-sm text-slate-300 italic pt-1">
              &ldquo;{profile.tagline}&rdquo;
            </p>
            <p className="text-xs text-slate-400 pt-2">{profile.location}</p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-cyanGlow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
              Connect
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-cyanGlow transition-colors"
              >
                <Linkedin className="w-4 h-4 text-electric" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-slate-300 hover:text-cyanGlow transition-colors"
              >
                <Mail className="w-4 h-4 text-electric" />
                Email
              </a>
              <a
                href={profile.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-cyanGlow transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-electric" />
                Zeony Technologies
              </a>
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-cyanGlow transition-colors"
                >
                  <Github className="w-4 h-4 text-electric" />
                  GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-slate-500 text-xs font-mono">
                  <Github className="w-4 h-4" />
                  GitHub (Configurable)
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 Vinod Kumar M M. All Rights Reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Next.js • Three.js • React Three Fiber • GSAP • Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
