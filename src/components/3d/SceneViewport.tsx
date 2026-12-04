'use client';

import React, { Component, createContext, useContext, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const ThreeCanvas = dynamic(
  () => import('./ThreeCanvas').then((m) => m.ThreeCanvas),
  { ssr: false }
);

const MotionPreferenceContext = createContext({ reducedMotion: false });

export function useSceneMotion() {
  return useContext(MotionPreferenceContext);
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('3D scene fallback activated:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneViewportProps {
  children: React.ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  fallback?: React.ReactNode;
  eager?: boolean;
  ariaLabel?: string;
}

export function SceneViewport({
  children,
  className = 'w-full h-full',
  cameraPosition = [0, 0, 7],
  fov = 45,
  fallback,
  eager = false,
  ariaLabel = 'Interactive 3D visualization',
}: SceneViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(eager);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setMounted(true);
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener('change', onMotionChange);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (!('WebGLRenderingContext' in window)) {
      setWebglSupported(false);
    }

    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useEffect(() => {
    if (eager) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '450px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  const fallbackNode = fallback ?? (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-midnight/70 via-obsidian to-void border border-electric/20 rounded-2xl">
      <div className="w-32 h-32 rounded-full bg-electric/15 blur-2xl" />
    </div>
  );

  if (!webglSupported) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden ${className}`}
        aria-label={ariaLabel}
      >
        {fallbackNode}
      </div>
    );
  }

  return (
    <MotionPreferenceContext.Provider value={{ reducedMotion }}>
      <div
        ref={containerRef}
        className={`relative overflow-hidden ${className}`}
        aria-label={ariaLabel}
      >
        {mounted && inView ? (
          <CanvasErrorBoundary fallback={fallbackNode}>
            <ThreeCanvas
              dpr={isMobile ? [1, 1.35] : [1, 1.85]}
              cameraPosition={cameraPosition}
              fov={fov}
              antialias={!isMobile}
            >
              {children}
            </ThreeCanvas>
          </CanvasErrorBoundary>
        ) : (
          fallbackNode
        )}
      </div>
    </MotionPreferenceContext.Provider>
  );
}
