'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { ExternalLink, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { zeonyProducts } from '@/data/products';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SceneViewport } from '@/components/3d/SceneViewport';

const ProductSceneContent = dynamic(
  () => import('@/components/3d/ProductScene').then((m) => m.ProductSceneContent),
  { ssr: false }
);

export function ProductsSection() {
  const [activeId, setActiveId] = useState(zeonyProducts[0].id);
  const activeProduct = zeonyProducts.find((p) => p.id === activeId) ?? zeonyProducts[0];

  return (
    <section id="products" className="relative py-24 sm:py-32 bg-obsidian overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Featured Software Products — Zeony Technologies"
            title="PROPRIETARY SAAS PLATFORMS BUILT FOR REAL OPERATIONS."
            description="Flagship software systems architected and engineered under Zeony Technologies—combining domain workflows, role-based portals, telemetry, and institutional governance."
          />
          <a
            href="https://www.zeonytechnologies.com/products"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel border-electric/30 text-xs font-mono text-cyanGlow hover:border-cyanGlow transition-all self-start lg:self-auto"
          >
            Official Zeony Products Page
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Product Switcher Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {zeonyProducts.map((product) => {
            const isSelected = product.id === activeId;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveId(product.id)}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  isSelected
                    ? 'glass-panel border-electric/60 shadow-[0_0_32px_rgba(56,189,248,0.18)]'
                    : 'bg-void/60 border-slate-800/90 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-electric">
                    PRODUCT {product.number}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {product.suiteLabel}
                  </span>
                </div>
                <p className="mt-2 font-display text-lg font-bold text-white">{product.name}</p>
                <p className="text-xs text-slate-400 truncate">{product.category}</p>
              </button>
            );
          })}
        </div>

        {/* Interactive SaaS Workspace & 3D Environment Showcase */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Product Identity & Architecture Modules */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <div
                  className={`relative h-14 w-44 rounded-xl overflow-hidden px-3 py-2 flex items-center ${
                    activeProduct.logoNeedsLightBg
                      ? 'bg-white border border-slate-200'
                      : 'bg-void/90 border border-slate-800'
                  }`}
                >
                  <Image
                    src={activeProduct.logo}
                    alt={activeProduct.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-cyanGlow">
                    {activeProduct.suiteLabel}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeProduct.name}
                  </h3>
                  {activeProduct.fullName && (
                    <p className="text-xs text-slate-400">{activeProduct.fullName}</p>
                  )}
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {activeProduct.description}
              </p>

              {/* Features Grid */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
                  Platform Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProduct.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 rounded-xl bg-void/70 border border-slate-800 px-3 py-2 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyanGlow shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Modules */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-electric" />
                  System Architecture Breakdown
                </h4>
                <div className="space-y-2.5">
                  {activeProduct.architectureModules.map((mod) => (
                    <div
                      key={mod.label}
                      className="rounded-xl bg-midnight/65 border border-slate-800/90 px-4 py-3"
                    >
                      <p className="text-xs font-semibold text-white">{mod.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{mod.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={activeProduct.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cobalt to-electric text-white text-xs font-semibold hover:brightness-110 transition-all"
                >
                  Request Product Demo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 hover:border-electric/60 text-xs font-medium text-slate-200 transition-all"
                >
                  Build Similar SaaS
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right 3D Product Environment + Interactive SaaS Console Preview */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl bg-void/85 border border-electric/25 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800/90 bg-midnight/60">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                    <span className="ml-2 font-mono text-[10px] text-slate-400">
                      {activeProduct.id}.zeony.cloud — 3D Spatial Preview
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-cyanGlow">INTERACTIVE 3D</span>
                </div>

                <div className="h-[290px] sm:h-[330px] w-full">
                  <SceneViewport
                    cameraPosition={[0, 0.8, 5.3]}
                    ariaLabel={`3D product environment for ${activeProduct.name}`}
                  >
                    <ProductSceneContent environmentType={activeProduct.environmentType} />
                  </SceneViewport>
                </div>

                {/* Live Dashboard Workspace Summary Strip */}
                <div className="p-4 border-t border-slate-800/90 bg-obsidian/90 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeProduct.telemetryPreview.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-void/90 border border-slate-800 p-3"
                    >
                      <p className="font-mono text-[10px] text-slate-400 uppercase">{item.label}</p>
                      <p className="text-xs font-semibold text-cyanGlow mt-1">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
