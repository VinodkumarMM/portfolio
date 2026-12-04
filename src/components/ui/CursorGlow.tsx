'use client';

import React, { useEffect, useState } from 'react';

export function CursorGlow() {
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: -300,
    y: -300,
    active: false,
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reduced) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, active: true });
    };
    const onLeave = () => setPos((prev) => ({ ...prev, active: false }));

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!pos.active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.085), transparent 65%)`,
      }}
    />
  );
}
