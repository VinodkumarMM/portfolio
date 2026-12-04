'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { DatabasePlatform } from '@/data/skills';
import { LabelSprite } from './WebGLCard';

interface DatabaseSceneContentProps {
  databases: DatabasePlatform[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function DatabaseSceneContent({
  databases,
  selectedId,
  onSelect,
}: DatabaseSceneContentProps) {
  const hubRef = useRef<THREE.Mesh>(null);
  const packetRef = useRef<THREE.Mesh>(null);

  const layout = useMemo(() => {
    return databases.map((db, idx) => {
      const angle = (idx / databases.length) * Math.PI * 2 - Math.PI / 2;
      const r = 2.45;
      return {
        db,
        pos: [Math.cos(angle) * r, Math.sin(angle) * 0.45, Math.sin(angle) * r] as [
          number,
          number,
          number,
        ],
      };
    });
  }, [databases]);

  useFrame((state, delta) => {
    if (hubRef.current) {
      hubRef.current.rotation.y += delta * 0.4;
    }
    if (packetRef.current) {
      const t = state.clock.elapsedTime * 1.4;
      const target = layout.find((l) => l.db.id === selectedId) ?? layout[0];
      const alpha = (Math.sin(t) + 1) / 2;
      packetRef.current.position.set(
        target.pos[0] * alpha,
        target.pos[1] * alpha,
        target.pos[2] * alpha
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 6, 5]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-5, -4, 3]} intensity={1.7} color="#8b5cf6" />

      <group>
        {/* Central Data Router Hub */}
        <mesh ref={hubRef}>
          <cylinderGeometry args={[0.55, 0.55, 0.9, 8]} />
          <meshStandardMaterial
            color="#0b182e"
            emissive="#38bdf8"
            emissiveIntensity={0.65}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Animated Data Packet */}
        <mesh ref={packetRef}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial
            color="#00e5ff"
            emissive="#00e5ff"
            emissiveIntensity={1.6}
          />
        </mesh>

        {layout.map(({ db, pos }) => {
          const isSelected = db.id === selectedId;
          return (
            <group key={db.id}>
              <Line
                points={[[0, 0, 0], pos]}
                color={isSelected ? db.accentColor : '#334155'}
                lineWidth={isSelected ? 2.2 : 1}
                transparent
                opacity={isSelected ? 0.9 : 0.45}
              />
              <Float speed={1.5} floatIntensity={0.2}>
                <group position={pos}>
                  {[-0.18, 0, 0.18].map((yOffset, diskIdx) => (
                    <mesh
                      key={diskIdx}
                      position={[0, yOffset, 0]}
                      onClick={() => onSelect(db.id)}
                      onPointerOver={() => {
                        document.body.style.cursor = 'pointer';
                      }}
                      onPointerOut={() => {
                        document.body.style.cursor = 'auto';
                      }}
                    >
                      <cylinderGeometry args={[0.38, 0.38, 0.12, 24]} />
                      <meshStandardMaterial
                        color={isSelected ? db.accentColor : '#0f172a'}
                        emissive={db.accentColor}
                        emissiveIntensity={isSelected ? 0.95 : 0.35}
                        metalness={0.75}
                        roughness={0.22}
                      />
                    </mesh>
                  ))}
                  <LabelSprite
                    text={db.name}
                    position={[0, -0.58, 0]}
                    scale={[1.3, 0.4, 1]}
                    active={isSelected}
                    accentColor={db.accentColor}
                    onClick={() => onSelect(db.id)}
                  />
                </group>
              </Float>
            </group>
          );
        })}
      </group>
    </>
  );
}
