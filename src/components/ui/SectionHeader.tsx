import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <div className={align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/10 border border-electric/25 text-cyanGlow font-mono text-[11px] uppercase tracking-[0.2em] mb-4 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyanGlow animate-pulse" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-300/90 text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
