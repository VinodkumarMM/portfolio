'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useSceneMotion } from './SceneViewport';
import { CodeCardMesh, LabelSprite } from './WebGLCard';

const ARCHITECTURE_NODES: {
  label: string;
  tag: string;
  pos: [number, number, number];
  color: string;
}[] = [
  { label: 'SaaS Core', tag: 'Next.js • TS', pos: [-2.45, 1.35, 0.35], color: '#38bdf8' },
  { label: 'AI / LLM', tag: 'RAG • TensorFlow', pos: [2.4, 1.4, -0.25], color: '#8b5cf6' },
  { label: 'Cloud Infra', tag: 'AWS • Docker', pos: [2.5, -1.15, 0.4], color: '#00e5ff' },
  { label: 'PostgreSQL', tag: 'Supabase • SQL', pos: [-2.3, -1.25, -0.35], color: '#60a5fa' },
  { label: 'Mobile Apps', tag: 'React Native', pos: [0.1, 2.25, -0.7], color: '#22d3ee' },
  { label: 'REST APIs', tag: 'Node • FastAPI', pos: [-0.15, -2.15, 0.45], color: '#a78bfa' },
];

function CoreRig() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const { reducedMotion } = useSceneMotion();

  useFrame((state, delta) => {
    const speed = reducedMotion ? 0.2 : 1;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.38,
        delta * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.22,
        delta * 2.5
      );
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 0.45 * speed;
      crystalRef.current.rotation.z = Math.sin(t * 0.6 * speed) * 0.12;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.28 * speed;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4 * speed) * 0.1;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.42 * speed;
      innerRingRef.current.rotation.z -= delta * 0.2 * speed;
    }
  });

  const pulsePositions = useMemo(() => {
    return ARCHITECTURE_NODES.map((n) => ({
      points: [new THREE.Vector3(0, 0, 0), new THREE.Vector3(...n.pos)] as [
        THREE.Vector3,
        THREE.Vector3,
      ],
      color: n.color,
    }));
  }, []);

  return (
    <group ref={groupRef}>
      {/* Central Digital Core */}
      <mesh ref={crystalRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#0a1930"
          emissive="#0284c7"
          emissiveIntensity={0.65}
          metalness={0.85}
          roughness={0.18}
          wireframe
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#00e5ff"
          emissiveIntensity={1.1}
          metalness={0.9}
          roughness={0.12}
        />
      </mesh>

      {/* Orbital Rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.9}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh ref={innerRingRef} rotation={[-Math.PI / 4, 0.4, 0]}>
        <torusGeometry args={[1.48, 0.02, 16, 80]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.95}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Network Connections & Software Architecture Nodes */}
      {pulsePositions.map((conn, i) => (
        <Line
          key={i}
          points={conn.points}
          color={conn.color}
          lineWidth={1.2}
          transparent
          opacity={0.45}
        />
      ))}

      {ARCHITECTURE_NODES.map((node, idx) => (
        <Float key={node.label} speed={reducedMotion ? 0.4 : 1.5 + idx * 0.15} floatIntensity={0.3}>
          <group position={node.pos}>
            <mesh>
              <dodecahedronGeometry args={[0.2, 0]} />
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
              subtext={node.tag}
              position={[0, -0.44, 0]}
              scale={[1.42, 0.5, 1]}
              accentColor={node.color}
            />
          </group>
        </Float>
      ))}

      {/* Floating Application / Code Windows */}
      <Float speed={reducedMotion ? 0.3 : 1.4} floatIntensity={0.35}>
        <CodeCardMesh
          position={[-2.05, 0.12, 1.15]}
          title="zeony.arch.ts"
          lines={['export const scale = true;', 'stack: [Next, R3F, AI]', 'status: PRODUCTION']}
        />
      </Float>
      <Float speed={reducedMotion ? 0.3 : 1.6} floatIntensity={0.35}>
        <CodeCardMesh
          position={[2.05, 0.2, 1.05]}
          title="saas.gateway"
          lines={['auth: RBAC_VERIFIED', 'db: PostgreSQL / RLS', 'uptime: monitored']}
        />
      </Float>

      <Sparkles count={80} scale={7.5} size={2.1} speed={reducedMotion ? 0.08 : 0.35} color="#38bdf8" />
    </group>
  );
}

export function HeroSceneContent() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={2.4} color="#38bdf8" />
      <pointLight position={[-5, -3, 4]} intensity={1.8} color="#8b5cf6" />
      <spotLight position={[0, 6, 3]} angle={0.5} penumbra={0.8} intensity={1.5} color="#00e5ff" />
      <CoreRig />
    </>
  );
}
