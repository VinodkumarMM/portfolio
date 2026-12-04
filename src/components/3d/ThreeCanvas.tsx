'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';

interface ThreeCanvasProps {
  children: React.ReactNode;
  dpr: [number, number];
  cameraPosition: [number, number, number];
  fov: number;
  antialias: boolean;
}

export function ThreeCanvas({
  children,
  dpr,
  cameraPosition,
  fov,
  antialias,
}: ThreeCanvasProps) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: cameraPosition, fov }}
      gl={{
        antialias,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
        });
      }}
      style={{ width: '100%', height: '100%', display: 'block', background: 'transparent' }}
    >
      {children}
    </Canvas>
  );
}
