'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface AboutSceneContentProps {
  activeStageIndex: number;
}

export function AboutSceneContent({ activeStageIndex }: AboutSceneContentProps) {
  const spineRef = useRef<THREE.Group>(null);

  const stageCoords = useMemo<[number, number, number][]>(
    () => [
      [-1.1, 2.2, 0],
      [1.0, 1.35, 0.3],
      [-0.95, 0.5, -0.25],
      [1.1, -0.35, 0.2],
      [-0.85, -1.2, 0.35],
      [0.95, -2.05, -0.2],
    ],
    []
  );

  useFrame((state, delta) => {
    if (spineRef.current) {
      spineRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.28;
      const targetY = THREE.MathUtils.lerp(
        spineRef.current.position.y,
        (activeStageIndex - 2.5) * 0.14,
        delta * 3
      );
      spineRef.current.position.y = targetY;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#38bdf8" />
      <pointLight position={[-4, -4, 3]} intensity={1.5} color="#8b5cf6" />

      <group ref={spineRef}>
        <Line points={stageCoords} color="#38bdf8" lineWidth={1.6} transparent opacity={0.55} />
        {stageCoords.map((pos, idx) => {
          const isActive = idx === activeStageIndex;
          return (
            <Float key={idx} speed={1.6} floatIntensity={0.25}>
              <group position={pos}>
                <mesh scale={isActive ? 1.35 : 0.9}>
                  <octahedronGeometry args={[0.28, 0]} />
                  <meshStandardMaterial
                    color={isActive ? '#00e5ff' : '#1e3a8a'}
                    emissive={isActive ? '#00e5ff' : '#38bdf8'}
                    emissiveIntensity={isActive ? 1.2 : 0.35}
                    metalness={0.8}
                    roughness={0.2}
                  />
                </mesh>
                {isActive && (
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.52, 0.02, 12, 48]} />
                    <meshStandardMaterial
                      color="#8b5cf6"
                      emissive="#8b5cf6"
                      emissiveIntensity={1}
                    />
                  </mesh>
                )}
              </group>
            </Float>
          );
        })}
        <Sparkles count={45} scale={5.5} size={1.8} speed={0.3} color="#7dd3fc" />
      </group>
    </>
  );
}
