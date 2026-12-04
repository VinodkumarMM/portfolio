import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, CheckCircle2, Cpu, Layers, Info } from 'lucide-react';
import { personalProjects } from '@/data/projects';

export function generateStaticParams() {
  return personalProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = personalProjects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = personalProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-void pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-cyanGlow hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Portfolio
          </Link>
          <Link
            href="/projects"
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            All Projects →
          </Link>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            {project.isConceptualShowcase && (
              <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-[11px] font-mono text-amber-200">
                Conceptual Architecture Showcase
              </span>
            )}
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-1 rounded-full bg-electric/15 border border-electric/30 text-[11px] font-mono text-cyanGlow"
              >
                {cat}
              </span>
            ))}
          </div>

          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              {project.title}
            </h1>
            <p className="mt-2 font-mono text-sm text-electric">{project.subtitle}</p>
          </div>

          <p className="text-base text-slate-200 leading-relaxed">{project.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-void/80 border border-slate-800 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-electric mb-2">
                Problem Context
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">{project.problemStatement}</p>
            </div>
            <div className="rounded-2xl bg-void/80 border border-slate-800 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-cyanGlow mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                System Architecture
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.architectureSummary}
              </p>
            </div>
          </div>

          {project.classesOrSpecs && (
            <div className="rounded-2xl bg-midnight/70 border border-electric/25 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-cyanGlow mb-3">
                Model Classification Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {project.classesOrSpecs.map((cls) => (
                  <span
                    key={cls}
                    className="px-3 py-1 rounded-lg bg-void border border-slate-800 text-xs font-mono text-sky-100"
                  >
                    {cls}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-electric" />
              Key Engineering Features
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl bg-void/70 border border-slate-800 p-3.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyanGlow shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-midnight border border-slate-800 text-xs font-mono text-cyanGlow"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.editableNote && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3.5 flex items-start gap-2.5 text-xs text-amber-200">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{project.editableNote}</span>
            </div>
          )}

          <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cobalt to-electric text-white text-xs font-semibold"
            >
              Discuss Similar Project
            </Link>
            <Link
              href="/projects"
              className="px-5 py-2.5 rounded-xl border border-slate-700 text-xs font-medium text-slate-200 hover:border-electric"
            >
              Explore More Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
