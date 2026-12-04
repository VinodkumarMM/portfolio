'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Quote, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { verifiedTestimonials } from '@/data/testimonials';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + verifiedTestimonials.length) % verifiedTestimonials.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % verifiedTestimonials.length);

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-obsidian overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Verified Testimonials"
            title="TRUSTED BY CLIENT LEADERS & ACADEMY ALUMNI."
            description="Authentic statements published on Zeony Technologies—representing real business transformations and hands-on mentorship outcomes."
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="p-3 rounded-xl glass-panel border-slate-800 hover:border-electric/50 text-slate-200 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="p-3 rounded-xl glass-panel border-slate-800 hover:border-electric/50 text-slate-200 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive 3D-tilted testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1200px]">
          {verifiedTestimonials.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-3xl p-6 sm:p-7 border transition-all duration-500 cursor-pointer flex flex-col justify-between ${
                  isHighlighted
                    ? 'glass-panel border-electric/55 shadow-[0_24px_60px_rgba(56,189,248,0.16)] md:-translate-y-1'
                    : 'bg-void/75 border-slate-800/90 hover:border-slate-700 hover:[transform:rotateY(2deg)_translateY(-3px)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-electric/10 border border-electric/25 text-[10px] font-mono text-cyanGlow">
                      {item.category}
                    </span>
                    <Quote className="w-5 h-5 text-electric/50" />
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden bg-white border border-slate-700 shrink-0">
                      <Image
                        src={item.avatar}
                        alt={item.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{item.author}</p>
                      <p className="text-xs text-slate-400">
                        {item.role}, {item.organization}
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] font-mono text-slate-500 flex items-center gap-1.5">
                    <ShieldCheck className="w-3 h-3 text-electric" />
                    {item.sourceNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
