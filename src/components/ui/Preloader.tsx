'use client';

import React, { useEffect, useState } from 'react';

export function Preloader() {
  const [phase, setPhase] = useState<'loading' | 'fading' | 'done'>('loading');
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(68), 100);
    const t2 = setTimeout(() => setProgress(100), 320);
    const t3 = setTimeout(() => setPhase('fading'), 620);
    const t4 = setTimeout(() => setPhase('done'), 920);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void px-6 transition-opacity duration-300 preloader-failsafe ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-live="polite"
    >
      <div className="relative flex flex-col items-center max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-2xl border border-electric/40 bg-midnight/80 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(56,189,248,0.25)]">
          <div className="w-7 h-7 border-2 border-cyanGlow border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="font-mono text-xs sm:text-sm tracking-[0.26em] text-cyanGlow uppercase">
          INITIALIZING VINOD&apos;S DIGITAL UNIVERSE...
        </p>
        <div className="mt-5 w-full h-1 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-cobalt via-electric to-cyanGlow transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => setPhase('done')}
          className="mt-5 text-[11px] font-mono text-slate-400 hover:text-slate-200 transition-colors"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
