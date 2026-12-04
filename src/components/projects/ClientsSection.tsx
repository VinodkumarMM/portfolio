'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Eye, X, Building, CheckCircle2, Info } from 'lucide-react';
import { clientTransformations, ClientTransformation } from '@/data/clients';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function ClientsSection() {
  const [selectedClient, setSelectedClient] = useState<ClientTransformation | null>(null);

  return (
    <section id="clients" className="relative py-24 sm:py-32 bg-void overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Client Projects & Digital Transformations"
          title="REAL BUSINESSES. REAL DIGITAL TRANSFORMATIONS."
          description="Organizations and institutions partnering with Zeony Technologies for web platforms, healthcare portals, fintech UX, digital catalogs, and enterprise solutions."
        />

        {/* Subtle Brand Ribbon */}
        <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-obsidian/70 py-4">
          <div className="flex w-max animate-marquee gap-8 px-4 items-center">
            {[...clientTransformations, ...clientTransformations].map((client, idx) => (
              <div
                key={`${client.slug}-${idx}`}
                className="flex items-center gap-3 px-4 py-2 rounded-xl bg-void/70 border border-slate-800/80 shrink-0"
              >
                <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white p-1">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white whitespace-nowrap">
                    {client.name}
                  </p>
                  <p className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                    {client.sector}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Transformation Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {clientTransformations.map((client) => (
            <article
              key={client.slug}
              className="group glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white border border-slate-200/80 p-1.5 shrink-0">
                    <Image
                      src={client.logo}
                      alt={`${client.name} logo`}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-midnight border border-slate-800 font-mono text-[10px] text-cyanGlow text-right">
                    {client.sector}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-cyanGlow transition-colors">
                  {client.name}
                </h3>
                <p className="text-xs font-mono text-electric mt-0.5">{client.headline}</p>

                <p className="mt-3 text-xs text-slate-300/90 leading-relaxed line-clamp-3">
                  {client.solutionDelivered}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {client.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-void/90 border border-slate-800 text-[10px] font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedClient(client)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-cyanGlow transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-electric" />
                  View Project
                </button>

                {client.liveUrl ? (
                  <a
                    href={client.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-cyanGlow hover:underline"
                  >
                    Live Site
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[10px] font-mono text-slate-500">Case Study</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedClient && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setSelectedClient(null)}
        >
          <div
            className="glass-panel max-w-2xl w-full rounded-3xl p-6 sm:p-8 border-electric/40 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white p-1.5">
                  <Image
                    src={selectedClient.logo}
                    alt={selectedClient.name}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <span className="font-mono text-[11px] text-cyanGlow uppercase tracking-wider">
                    {selectedClient.sector}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedClient.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClient(null)}
                aria-label="Close case study"
                className="p-2 rounded-xl bg-void/80 border border-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm">
              <div className="rounded-2xl bg-void/75 border border-slate-800 p-4">
                <p className="font-mono text-[11px] text-electric uppercase tracking-wider mb-1">
                  Business Challenge
                </p>
                <p className="text-slate-300 leading-relaxed">{selectedClient.businessProblem}</p>
              </div>

              <div className="rounded-2xl bg-void/75 border border-slate-800 p-4">
                <p className="font-mono text-[11px] text-cyanGlow uppercase tracking-wider mb-1">
                  Digital Solution Delivered
                </p>
                <p className="text-slate-200 leading-relaxed">{selectedClient.solutionDelivered}</p>
              </div>

              <div>
                <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-2">
                  Verified Notes
                </p>
                <ul className="space-y-2">
                  {selectedClient.verifiedHighlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyanGlow shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedClient.isEditablePlaceholder && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 flex items-start gap-2.5 text-xs text-amber-200">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Detailed stack or live URL for {selectedClient.name} is configured as an
                    editable placeholder in <code className="font-mono">src/data/clients.ts</code>.
                  </span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-3">
                {selectedClient.liveUrl ? (
                  <a
                    href={selectedClient.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cobalt to-electric text-white text-xs font-semibold"
                  >
                    Visit Live Website
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-void border border-slate-800 text-xs font-mono text-slate-400">
                    <Building className="w-3.5 h-3.5" />
                    {selectedClient.liveUrlNote}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
