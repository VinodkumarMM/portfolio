'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  Eye,
  FlaskConical,
  Layers,
} from 'lucide-react';
import {
  personalProjects,
  projectCategories,
  ProjectCategory,
} from '@/data/projects';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function PersonalProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    personalProjects[0].slug
  );

  const filtered =
    selectedCategory === 'All Projects'
      ? personalProjects
      : personalProjects.filter((p) =>
          p.categories.includes(selectedCategory as Exclude<ProjectCategory, 'All Projects'>)
        );

  const featured = filtered.filter((p) => p.featured);
  const additional = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-obsidian overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Personal Engineering & R&D Projects"
            title="AI SYSTEMS, COMPUTER VISION & CUSTOM SOFTWARE."
            description="Individual engineering work spanning deep learning, computer vision, developer tooling, full-stack web apps, and cross-platform mobile systems—distinct from Zeony's proprietary product suite."
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel border-electric/30 text-xs font-mono text-cyanGlow hover:border-cyanGlow transition-all self-start lg:self-auto"
          >
            Full Project Archive
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all border ${
                  active
                    ? 'bg-electric/20 border-electric text-cyanGlow shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                    : 'bg-void/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured AI & Computer Vision Flagships */}
        {featured.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featured.map((project, idx) => (
              <article
                key={project.slug}
                className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violetGlow/15 border border-violetGlow/35 text-[11px] font-mono text-violet-300">
                      <FlaskConical className="w-3.5 h-3.5" />
                      Featured Project 0{idx + 1}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.categories.slice(0, 2).map((c) => (
                        <span
                          key={c}
                          className="px-2 py-0.5 rounded bg-void/90 border border-slate-800 text-[10px] font-mono text-slate-400"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-cyanGlow mt-1">{project.subtitle}</p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

                  {project.classesOrSpecs && (
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
                        Verified Recognition Classes
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.classesOrSpecs.map((cls) => (
                          <span
                            key={cls}
                            className="px-2.5 py-1 rounded-lg bg-midnight border border-electric/25 text-[11px] font-mono text-sky-200"
                          >
                            {cls}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <ul className="space-y-1.5 pt-1">
                    {project.features.map((f) => (
                      <li key={f} className="text-xs text-slate-300 flex items-start gap-2">
                        <Cpu className="w-3.5 h-3.5 text-electric shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-void border border-slate-800 text-[10px] font-mono text-cyanGlow"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-electric/15 border border-electric/40 text-xs font-semibold text-white hover:bg-electric/25 transition-all"
                  >
                    <Eye className="w-3.5 h-3.5 text-cyanGlow" />
                    Case Study
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Expandable Engineering Works */}
        {additional.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cyanGlow flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Additional Engineering Systems &amp; Expandable Works ({additional.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {additional.map((project) => {
                const isOpen = expandedSlug === project.slug;
                return (
                  <div
                    key={project.slug}
                    className="rounded-2xl bg-void/75 border border-slate-800/90 hover:border-electric/40 transition-all p-5"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                      className="w-full text-left flex items-start justify-between gap-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          {project.isConceptualShowcase && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 text-[9px] font-mono text-amber-200 uppercase">
                              Conceptual Showcase
                            </span>
                          )}
                          <span className="text-[10px] font-mono text-electric">
                            {project.categories.join(' • ')}
                          </span>
                        </div>
                        <h4 className="font-display text-base sm:text-lg font-bold text-white">
                          {project.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">{project.subtitle}</p>
                      </div>
                      <span className="p-1.5 rounded-lg bg-midnight border border-slate-800 text-slate-300 shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-midnight border border-slate-800 text-[10px] font-mono text-sky-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        {project.editableNote && (
                          <p className="text-[11px] font-mono text-slate-500">
                            Note: {project.editableNote}
                          </p>
                        )}
                        <div className="pt-1">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyanGlow hover:underline"
                          >
                            Open Full Case Study
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
