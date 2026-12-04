'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LabelSprite } from './WebGLCard';

interface SaaSLayer {
  id: string;
  title: string;
  subtitle: string;
}

export function SaaSArchitectureSceneContent({
  layers,
  selectedId,
  onSelect,
}: {
  layers: SaaSLayer[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const stackRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (stackRef.current) {
      stackRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.16 - 0.35;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[5, 6, 5]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-4, -3, 3]} intensity={1.5} color="#8b5cf6" />

      <group ref={stackRef} rotation={[0.25, -0.35, 0]}>
        {layers.map((layer, index) => {
          const isSelected = layer.id === selectedId;
          const y = (layers.length / 2 - index - 0.5) * 0.54;
          return (
            <group key={layer.id} position={[0, y, isSelected ? 0.35 : 0]}>
              <mesh
                onClick={() => onSelect(layer.id)}
                onPointerOver={() => {
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  document.body.style.cursor = 'auto';
                }}
              >
                <boxGeometry args={[3.1, 0.22, 1.85]} />
                <meshStandardMaterial
                  color={isSelected ? '#0284c7' : '#0f172a'}
                  emissive={isSelected ? '#00e5ff' : '#1e3a8a'}
                  emissiveIntensity={isSelected ? 0.95 : 0.3}
                  metalness={0.8}
                  roughness={0.2}
                  transparent
                  opacity={isSelected ? 0.96 : 0.8}
                />
              </mesh>
              <LabelSprite
                text={layer.title}
                position={[2.35, 0, 0]}
                scale={[1.75, 0.42, 1]}
                active={isSelected}
                onClick={() => onSelect(layer.id)}
              />
            </group>
          );
        })}
      </group>
    </>
  );
}
