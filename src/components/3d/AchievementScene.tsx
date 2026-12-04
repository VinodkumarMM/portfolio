'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { AchievementItem } from '@/data/profile';
import { LabelSprite } from './WebGLCard';

export function AchievementSceneContent({
  achievements,
  selectedId,
  onSelect,
}: {
  achievements: AchievementItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.12;
    }
  });

  const positions: [number, number, number][] = [
    [-2.2, 0.15, -0.25],
    [0, 0.35, 0.35],
    [2.2, 0.15, -0.25],
  ];

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 5, 5]} intensity={2.4} color="#38bdf8" />
      <pointLight position={[-4, 3, 4]} intensity={1.8} color="#f59e0b" />

      <group ref={groupRef}>
        {achievements.map((item, idx) => {
          const isSelected = item.id === selectedId;
          const pos = positions[idx] ?? [0, 0, 0];
          return (
            <Float key={item.id} speed={1.5 + idx * 0.2} floatIntensity={0.25}>
              <group position={pos}>
                <mesh
                  scale={isSelected ? 1.14 : 0.96}
                  onClick={() => onSelect(item.id)}
                  onPointerOver={() => {
                    document.body.style.cursor = 'pointer';
                  }}
                  onPointerOut={() => {
                    document.body.style.cursor = 'auto';
                  }}
                >
                  <boxGeometry args={[1.65, 2.05, 0.12]} />
                  <meshStandardMaterial
                    color={isSelected ? '#1e293b' : '#0b1220'}
                    emissive={isSelected ? '#38bdf8' : '#1e3a8a'}
                    emissiveIntensity={isSelected ? 0.55 : 0.2}
                    metalness={0.88}
                    roughness={0.18}
                  />
                </mesh>
                <mesh position={[0, 0.45, 0.12]}>
                  <octahedronGeometry args={[0.26, 0]} />
                  <meshStandardMaterial
                    color={idx === 0 ? '#f59e0b' : '#38bdf8'}
                    emissive={idx === 0 ? '#d97706' : '#00e5ff'}
                    emissiveIntensity={isSelected ? 1.2 : 0.6}
                    metalness={0.9}
                    roughness={0.15}
                  />
                </mesh>
                <LabelSprite
                  text={item.title.split('—')[0].trim()}
                  subtext={item.badgeCode}
                  position={[0, -0.35, 0.15]}
                  scale={[1.75, 0.58, 1]}
                  active={isSelected}
                  accentColor={idx === 0 ? '#f59e0b' : '#38bdf8'}
                  onClick={() => onSelect(item.id)}
                />
              </group>
            </Float>
          );
        })}
      </group>
    </>
  );
}
