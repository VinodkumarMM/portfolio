'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SkillCategory } from '@/data/skills';
import { LabelSprite } from './WebGLCard';

interface TechnologyUniverseProps {
  categories: SkillCategory[];
  selectedId: string;
  onSelect: (id: string) => void;
}

function UniverseNodes({ categories, selectedId, onSelect }: TechnologyUniverseProps) {
  const coreRef = useRef<THREE.Mesh>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const nodePositions = useMemo(() => {
    const radius = 3.05;
    return categories.map((cat, index) => {
      const angle = (index / categories.length) * Math.PI * 2;
      const yOffset = Math.sin(index * 1.4) * 0.9;
      return {
        category: cat,
        position: [
          Math.cos(angle) * radius,
          yOffset,
          Math.sin(angle) * radius,
        ] as [number, number, number],
      };
    });
  }, [categories]);

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x += delta * 0.12;
    }
    if (orbitGroupRef.current && !hoveredId) {
      orbitGroupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group>
      {/* Central Core */}
      <group>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#0b1f3a"
            emissive="#0284c7"
            emissiveIntensity={0.8}
            wireframe
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.48, 24, 24]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#00e5ff"
            emissiveIntensity={1.1}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
        <LabelSprite
          text="VINOD ECOSYSTEM"
          subtext="8 Engineering Stacks"
          position={[0, -1.35, 0]}
          scale={[2.2, 0.72, 1]}
          active
        />
      </group>

      {/* Orbiting Category Satellites */}
      <group ref={orbitGroupRef}>
        {nodePositions.map(({ category, position }) => {
          const isSelected = category.id === selectedId;
          const isHovered = category.id === hoveredId;

          return (
            <group key={category.id}>
              <Line
                points={[[0, 0, 0], position]}
                color={isSelected || isHovered ? category.accentColor : '#334155'}
                lineWidth={isSelected ? 2.2 : 1.1}
                transparent
                opacity={isSelected || isHovered ? 0.85 : 0.4}
              />
              <Float speed={1.4} floatIntensity={0.22}>
                <group position={position}>
                  <mesh
                    scale={isSelected ? 1.38 : isHovered ? 1.2 : 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(category.id);
                    }}
                    onPointerOver={(e) => {
                      e.stopPropagation();
                      setHoveredId(category.id);
                      document.body.style.cursor = 'pointer';
                    }}
                    onPointerOut={() => {
                      setHoveredId(null);
                      document.body.style.cursor = 'auto';
                    }}
                  >
                    <dodecahedronGeometry args={[0.34, 0]} />
                    <meshStandardMaterial
                      color={isSelected ? category.accentColor : '#0f172a'}
                      emissive={category.accentColor}
                      emissiveIntensity={isSelected ? 1.3 : isHovered ? 0.9 : 0.45}
                      metalness={0.75}
                      roughness={0.22}
                    />
                  </mesh>
                  <LabelSprite
                    text={category.shortLabel}
                    position={[0, -0.62, 0]}
                    scale={[1.45, 0.44, 1]}
                    active={isSelected}
                    accentColor={category.accentColor}
                    onClick={() => onSelect(category.id)}
                  />
                </group>
              </Float>
            </group>
          );
        })}
      </group>

      <Sparkles count={70} scale={9} size={1.8} speed={0.25} color="#38bdf8" />
    </group>
  );
}

export function TechnologyUniverseContent(props: TechnologyUniverseProps) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[6, 6, 6]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-6, -4, -4]} intensity={1.8} color="#8b5cf6" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      <UniverseNodes {...props} />
    </>
  );
}
