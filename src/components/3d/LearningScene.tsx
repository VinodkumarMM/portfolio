'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { LabelSprite } from './WebGLCard';

const LEARNING_NODES: { label: string; pos: [number, number, number]; color: string }[] = [
  { label: 'Web Development', pos: [-2.1, 1.2, 0.2], color: '#38bdf8' },
  { label: 'Generative AI', pos: [2.1, 1.15, -0.2], color: '#a855f7' },
  { label: 'Digital Marketing', pos: [2.25, -0.65, 0.35], color: '#22d3ee' },
  { label: 'Software Eng', pos: [-2.2, -0.75, -0.3], color: '#60a5fa' },
  { label: 'Mobile Apps', pos: [0.1, 1.95, -0.45], color: '#00e5ff' },
  { label: 'Cloud Infra', pos: [0, -1.8, 0.4], color: '#8b5cf6' },
];

export function LearningSceneContent() {
  const hubRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const lines = useMemo(() => {
    return LEARNING_NODES.map((n) => ({
      points: [new THREE.Vector3(0, 0, 0), new THREE.Vector3(...n.pos)] as [
        THREE.Vector3,
        THREE.Vector3,
      ],
      color: n.color,
    }));
  }, []);

  useFrame((_, delta) => {
    if (hubRef.current) hubRef.current.rotation.y += delta * 0.35;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.25;
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[5, 5, 5]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-5, -4, 4]} intensity={1.7} color="#a855f7" />

      <group>
        <mesh ref={hubRef}>
          <octahedronGeometry args={[0.78, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#38bdf8"
            emissiveIntensity={0.85}
            wireframe
          />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.25, 0.02, 12, 72]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.9} />
        </mesh>
        <LabelSprite
          text="ZEONY ACADEMY"
          position={[0, -0.98, 0]}
          scale={[1.65, 0.44, 1]}
          active
        />

        {lines.map((l, i) => (
          <Line key={i} points={l.points} color={l.color} lineWidth={1.3} transparent opacity={0.5} />
        ))}

        {LEARNING_NODES.map((node, i) => (
          <Float key={node.label} speed={1.5 + i * 0.15} floatIntensity={0.25}>
            <group position={node.pos}>
              <mesh>
                <icosahedronGeometry args={[0.24, 0]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={0.85}
                  metalness={0.75}
                  roughness={0.2}
                />
              </mesh>
              <LabelSprite
                text={node.label}
                position={[0, -0.45, 0]}
                scale={[1.45, 0.4, 1]}
                accentColor={node.color}
              />
            </group>
          </Float>
        ))}

        <Sparkles count={50} scale={6.5} size={1.7} speed={0.25} color="#7dd3fc" />
      </group>
    </>
  );
}
