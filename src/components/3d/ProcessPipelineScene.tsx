'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { LabelSprite } from './WebGLCard';

export function ProcessPipelineSceneContent({
  stages,
  activeStage,
  onSelect,
}: {
  stages: { number: string; title: string }[];
  activeStage: number;
  onSelect: (index: number) => void;
}) {
  const artifactRef = useRef<THREE.Mesh>(null);

  const coords = useMemo<[number, number, number][]>(() => {
    return stages.map((_, idx) => {
      const x = -3.3 + idx * 1.1;
      const y = Math.sin(idx * 0.9) * 0.45;
      return [x, y, 0];
    });
  }, [stages]);

  useFrame((state, delta) => {
    if (artifactRef.current) {
      const target = coords[activeStage] ?? coords[0];
      artifactRef.current.position.x = THREE.MathUtils.lerp(
        artifactRef.current.position.x,
        target[0],
        delta * 4
      );
      artifactRef.current.position.y = THREE.MathUtils.lerp(
        artifactRef.current.position.y,
        target[1] + 0.42,
        delta * 4
      );
      artifactRef.current.rotation.y += delta * 1.4;
      artifactRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[0, 4, 5]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-4, -2, 3]} intensity={1.5} color="#8b5cf6" />

      <group>
        <Line points={coords} color="#38bdf8" lineWidth={2} transparent opacity={0.6} />

        {/* Moving Product Artifact */}
        <mesh ref={artifactRef} position={[coords[0][0], coords[0][1] + 0.42, 0]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#00e5ff"
            emissive="#00e5ff"
            emissiveIntensity={1.4}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {coords.map((pos, idx) => {
          const isActive = idx === activeStage;
          return (
            <group key={stages[idx].number} position={pos}>
              <mesh
                onClick={() => onSelect(idx)}
                onPointerOver={() => {
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  document.body.style.cursor = 'auto';
                }}
              >
                <cylinderGeometry args={[0.26, 0.26, 0.14, 18]} />
                <meshStandardMaterial
                  color={isActive ? '#38bdf8' : '#0f172a'}
                  emissive={isActive ? '#00e5ff' : '#1e3a8a'}
                  emissiveIntensity={isActive ? 1.1 : 0.35}
                  metalness={0.8}
                  roughness={0.2}
                />
              </mesh>
              <LabelSprite
                text={`${stages[idx].number} ${stages[idx].title}`}
                position={[0, -0.52, 0]}
                scale={[1.18, 0.36, 1]}
                active={isActive}
                onClick={() => onSelect(idx)}
              />
            </group>
          );
        })}
      </group>
    </>
  );
}
