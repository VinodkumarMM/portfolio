'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export function CompanySceneContent({ activeIndex }: { activeIndex: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = i % 2 === 0 ? 2.15 : 1.55;
      pts.push([Math.cos(a) * r, Math.sin(i * 1.1) * 0.75, Math.sin(a) * r]);
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 5, 4]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-4, -3, 4]} intensity={1.6} color="#8b5cf6" />

      <group ref={groupRef}>
        {/* Zeony Architectural Cube Matrix */}
        <mesh rotation={[0.45, 0.75, 0]}>
          <boxGeometry args={[1.05, 1.05, 1.05]} />
          <meshStandardMaterial
            color="#0b1f3b"
            emissive="#0284c7"
            emissiveIntensity={0.65}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
        <mesh rotation={[0.45, 0.75, 0]}>
          <boxGeometry args={[1.28, 1.28, 1.28]} />
          <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.45} />
        </mesh>

        {nodes.map((pos, idx) => {
          const isActive = idx === activeIndex;
          return (
            <group key={idx}>
              <Line
                points={[
                  [0, 0, 0],
                  pos,
                ]}
                color={isActive ? '#00e5ff' : '#1e3a8a'}
                lineWidth={isActive ? 2 : 0.8}
                transparent
                opacity={isActive ? 0.9 : 0.35}
              />
              <Float speed={1.5} floatIntensity={0.2}>
                <mesh position={pos} scale={isActive ? 1.45 : 0.95}>
                  <boxGeometry args={[0.24, 0.24, 0.24]} />
                  <meshStandardMaterial
                    color={isActive ? '#38bdf8' : '#172554'}
                    emissive={isActive ? '#00e5ff' : '#38bdf8'}
                    emissiveIntensity={isActive ? 1.2 : 0.3}
                    metalness={0.8}
                    roughness={0.2}
                  />
                </mesh>
              </Float>
            </group>
          );
        })}
        <Sparkles count={40} scale={6} size={1.6} speed={0.25} color="#38bdf8" />
      </group>
    </>
  );
}
