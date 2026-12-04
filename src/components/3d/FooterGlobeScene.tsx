'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export function FooterGlobeSceneContent() {
  const globeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 4]} intensity={1.8} color="#38bdf8" />
      <pointLight position={[-4, -3, 2]} intensity={1.4} color="#8b5cf6" />

      <group position={[0, -0.2, 0]}>
        <mesh ref={globeRef}>
          <icosahedronGeometry args={[2.1, 2]} />
          <meshStandardMaterial
            color="#071226"
            emissive="#0284c7"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[2.65, 0.015, 12, 96]} />
          <meshStandardMaterial color="#38bdf8" emissive="#00e5ff" emissiveIntensity={0.8} transparent opacity={0.55} />
        </mesh>
        <Sparkles count={45} scale={6.5} size={1.6} speed={0.2} color="#38bdf8" />
      </group>
    </>
  );
}
