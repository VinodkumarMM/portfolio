'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

type EnvType = 'drivelogs' | 'campustest' | 'netfra' | 'fwapms';

function DriveLogsRig() {
  const carRef = useRef<THREE.Group>(null);
  const trackPoints = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      pts.push([Math.cos(a) * 2.1, Math.sin(a * 2) * 0.16, Math.sin(a) * 1.45]);
    }
    return pts;
  }, []);

  useFrame((state) => {
    if (carRef.current) {
      const a = state.clock.elapsedTime * 0.9;
      const x = Math.cos(a) * 2.1;
      const y = Math.sin(a * 2) * 0.16 + 0.18;
      const z = Math.sin(a) * 1.45;
      carRef.current.position.set(x, y, z);
      carRef.current.rotation.y = -a;
    }
  });

  return (
    <group rotation={[0.32, 0, 0]}>
      <Line points={trackPoints} color="#eab308" lineWidth={2.5} transparent opacity={0.85} />
      <gridHelper args={[6, 14, '#334155', '#0f172a']} position={[0, -0.35, 0]} />
      <group ref={carRef}>
        <mesh>
          <boxGeometry args={[0.45, 0.2, 0.72]} />
          <meshStandardMaterial color="#eab308" emissive="#ca8a04" emissiveIntensity={0.65} metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.16, -0.04]}>
          <boxGeometry args={[0.36, 0.14, 0.36]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.7} />
        </mesh>
      </group>
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 2.1, 0.25, Math.sin(a) * 1.45]}>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial color="#38bdf8" emissive="#00e5ff" emissiveIntensity={1} />
          </mesh>
        );
      })}
    </group>
  );
}

function CampusTestRig() {
  const scannerRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.22;
    if (scannerRef.current) {
      scannerRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.75;
    }
  });

  return (
    <group ref={groupRef}>
      {[-1.3, 0, 1.3].map((x, idx) => (
        <Float key={idx} speed={1.6 + idx * 0.2} floatIntensity={0.25}>
          <mesh position={[x, idx === 1 ? 0.25 : -0.15, idx === 1 ? 0.45 : -0.3]}>
            <boxGeometry args={[1.05, 1.35, 0.06]} />
            <meshStandardMaterial
              color="#0b182f"
              emissive="#38bdf8"
              emissiveIntensity={idx === 1 ? 0.65 : 0.3}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
        </Float>
      ))}
      <mesh ref={scannerRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.85, 0.025, 12, 64]} />
        <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

function NetfraRig() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo<[number, number, number][]>(
    () => [
      [0, 0, 0],
      [-1.7, 0.9, 0.3],
      [1.7, 0.85, -0.35],
      [-1.5, -0.95, -0.4],
      [1.6, -0.9, 0.4],
      [0, 1.55, -0.2],
    ],
    []
  );

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.2;
    if (pulseRef.current) {
      const idx = Math.floor(state.clock.elapsedTime) % (nodes.length - 1) + 1;
      const frac = state.clock.elapsedTime % 1;
      const target = nodes[idx];
      pulseRef.current.position.set(target[0] * frac, target[1] * frac, target[2] * frac);
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.slice(1).map((pos, idx) => (
        <Line
          key={idx}
          points={[
            [0, 0, 0],
            pos,
          ]}
          color="#00e5ff"
          lineWidth={1.4}
          transparent
          opacity={0.55}
        />
      ))}
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <icosahedronGeometry args={[idx === 0 ? 0.38 : 0.22, 0]} />
          <meshStandardMaterial
            color={idx === 0 ? '#00e5ff' : '#0ea5e9'}
            emissive="#00e5ff"
            emissiveIntensity={idx === 0 ? 1.2 : 0.7}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

function FwapmsRig() {
  const tokenRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const levels = [-1.05, -0.35, 0.35, 1.05];

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.2;
    if (tokenRef.current) {
      const cycle = (state.clock.elapsedTime * 0.45) % 1;
      tokenRef.current.position.y = -1.05 + cycle * 2.1;
    }
  });

  return (
    <group ref={groupRef}>
      {levels.map((y, idx) => {
        const size = 2.1 - idx * 0.35;
        return (
          <mesh key={idx} position={[0, y, 0]}>
            <boxGeometry args={[size, 0.16, size * 0.7]} />
            <meshStandardMaterial
              color="#1e1b4b"
              emissive="#8b5cf6"
              emissiveIntensity={0.35 + idx * 0.2}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
        );
      })}
      <mesh ref={tokenRef} position={[0, 0, 0.85]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#38bdf8" emissive="#00e5ff" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

export function ProductSceneContent({ environmentType }: { environmentType: EnvType }) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[4, 5, 5]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-4, -3, 3]} intensity={1.6} color="#8b5cf6" />
      {environmentType === 'drivelogs' && <DriveLogsRig />}
      {environmentType === 'campustest' && <CampusTestRig />}
      {environmentType === 'netfra' && <NetfraRig />}
      {environmentType === 'fwapms' && <FwapmsRig />}
      <Sparkles count={30} scale={5.5} size={1.5} speed={0.25} color="#7dd3fc" />
    </>
  );
}
