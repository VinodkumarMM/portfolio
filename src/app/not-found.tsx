import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-void flex items-center justify-center px-6 py-24">
      <div className="glass-panel max-w-lg w-full rounded-3xl p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-electric/15 border border-electric/35 flex items-center justify-center mx-auto text-cyanGlow">
          <Compass className="w-7 h-7" />
        </div>
        <p className="font-mono text-xs tracking-[0.25em] text-cyanGlow uppercase">
          Error 404 // Coordinate Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Outside the Mapped Universe
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          The page or project coordinate you requested doesn&apos;t exist. Return to the main
          portfolio or browse the project archive.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cobalt to-electric text-white text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 text-slate-200 text-xs font-medium hover:border-electric"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
