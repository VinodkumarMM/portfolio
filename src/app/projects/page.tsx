import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Cpu } from 'lucide-react';
import { personalProjects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects & Case Studies',
  description:
    'Complete engineering archive of AI, computer vision, SaaS, custom enterprise software, web, and mobile applications built by Vinod Kumar M M.',
};

export default function ProjectsArchivePage() {
  return (
    <div className="min-h-screen bg-void pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-cyanGlow hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Portfolio
          </Link>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Engineering Projects &amp; Case Studies
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            Individual AI/ML research projects, computer vision pipelines, developer tools, custom
            software systems, and mobile architecture showcases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personalProjects.map((project) => (
            <article
              key={project.slug}
              className="glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  {project.isConceptualShowcase && (
                    <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 text-[10px] font-mono text-amber-200">
                      Conceptual Showcase
                    </span>
                  )}
                  <span className="text-[11px] font-mono text-cyanGlow">
                    {project.categories.join(' • ')}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-white">{project.title}</h2>
                <p className="text-xs font-mono text-electric">{project.subtitle}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-void border border-slate-800 text-[10px] font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Cpu className="w-3.5 h-3.5 text-electric" />
                  {project.features.length} Core Capabilities
                </span>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyanGlow hover:underline"
                >
                  Read Case Study
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
