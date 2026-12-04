'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export type MobileAppMode = 'ecommerce' | 'travel' | 'business' | 'dashboard';

const MODE_CONTENT: Record<
  MobileAppMode,
  {
    title: string;
    badge: string;
    accentColor: string;
    cards: { label: string; meta: string }[];
    cta: string;
  }
> = {
  ecommerce: {
    title: 'ShopPulse Mobile',
    badge: 'CONCEPTUAL E-COMMERCE DEMO',
    accentColor: '#38bdf8',
    cards: [
      { label: 'Catalog & Variants', meta: 'Instant Search • Filters' },
      { label: 'Smart Cart & Checkout', meta: 'Payment Gateway Ready' },
      { label: 'Live Order Tracking', meta: 'Push Status Updates' },
    ],
    cta: 'Checkout Flow',
  },
  travel: {
    title: 'VoyageGo Booking',
    badge: 'CONCEPTUAL TRAVEL DEMO',
    accentColor: '#60a5fa',
    cards: [
      { label: 'Destination Discovery', meta: 'Availability Calendar' },
      { label: 'Instant Slot Booking', meta: 'Dynamic Pricing Engine' },
      { label: 'Digital Itinerary Pass', meta: 'QR Check-in Ready' },
    ],
    cta: 'Confirm Booking',
  },
  business: {
    title: 'Zeony Ops Mobile',
    badge: 'BUSINESS APP ARCHITECTURE',
    accentColor: '#22d3ee',
    cards: [
      { label: 'Role-Scoped Login', meta: 'JWT / Biometric Ready' },
      { label: 'Client & Task Queue', meta: 'Offline-Aware Sync' },
      { label: 'Approval Notifications', meta: 'Instant Audit Log' },
    ],
    cta: 'Approve Request',
  },
  dashboard: {
    title: 'Executive Telemetry',
    badge: 'MOBILE ANALYTICS DEMO',
    accentColor: '#a78bfa',
    cards: [
      { label: 'Operational Health', meta: 'Live API Metrics' },
      { label: 'Alert Feed', meta: 'Threshold Triggers' },
      { label: 'Exportable Digests', meta: 'Role-Based Views' },
    ],
    cta: 'View Telemetry',
  },
};

function createPhoneScreenTexture(mode: MobileAppMode) {
  const data = MODE_CONTENT[mode];
  const canvas = document.createElement('canvas');
  canvas.width = 460;
  canvas.height = 920;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#050914';
    ctx.fillRect(0, 0, 460, 920);

    // Notch
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(160, 20, 140, 24, 12);
    ctx.fill();

    // Badge
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.beginPath();
    ctx.roundRect(28, 72, 340, 38, 19);
    ctx.fill();
    ctx.fillStyle = data.accentColor;
    ctx.font = 'bold 17px ui-monospace, monospace';
    ctx.fillText(data.badge, 46, 97);

    // Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillText(data.title, 28, 154);

    // Cards
    data.cards.forEach((c, idx) => {
      const top = 195 + idx * 175;
      ctx.fillStyle = '#0c1528';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(28, top, 404, 145, 22);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 25px system-ui, sans-serif';
      ctx.fillText(c.label, 52, top + 56);

      ctx.fillStyle = '#7dd3fc';
      ctx.font = '500 20px ui-monospace, monospace';
      ctx.fillText(c.meta, 52, top + 102);
    });

    // CTA button
    ctx.fillStyle = data.accentColor;
    ctx.beginPath();
    ctx.roundRect(28, 790, 404, 72, 20);
    ctx.fill();
    ctx.fillStyle = '#020617';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(data.cta, 230, 835);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createTabletScreenTexture(mode: MobileAppMode) {
  const data = MODE_CONTENT[mode];
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 840;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#060d1c';
    ctx.fillRect(0, 0, 640, 840);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px ui-monospace, monospace';
    ctx.fillText('TABLET COMPANION VIEW', 40, 68);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 38px system-ui, sans-serif';
    ctx.fillText(data.title, 40, 120);

    // 2 stat tiles
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(40, 165, 265, 130, 20);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px system-ui, sans-serif';
    ctx.fillText('Platform', 62, 212);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.fillText('iOS + Android', 62, 258);

    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(335, 165, 265, 130, 20);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px system-ui, sans-serif';
    ctx.fillText('Runtime', 357, 212);
    ctx.fillStyle = '#a78bfa';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.fillText('React Native', 357, 258);

    // Architecture bar
    ctx.fillStyle = '#0b1426';
    ctx.beginPath();
    ctx.roundRect(40, 340, 560, 420, 24);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText('Synchronized API Modules', 68, 396);
    data.cards.forEach((c, idx) => {
      const y = 450 + idx * 100;
      ctx.fillStyle = '#13203b';
      ctx.beginPath();
      ctx.roundRect(68, y, 504, 76, 14);
      ctx.fill();
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.fillText(`${c.label}  —  ${c.meta}`, 90, y + 46);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function MobileAppSceneContent({ mode }: { mode: MobileAppMode }) {
  const phoneRef = useRef<THREE.Group>(null);
  const tabletRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const phoneTex = useMemo(() => createPhoneScreenTexture(mode), [mode]);
  const tabletTex = useMemo(() => createTabletScreenTexture(mode), [mode]);

  useEffect(() => {
    return () => {
      phoneTex.dispose();
      tabletTex.dispose();
    };
  }, [phoneTex, tabletTex]);

  useFrame((_, delta) => {
    if (phoneRef.current) {
      phoneRef.current.rotation.y = THREE.MathUtils.lerp(
        phoneRef.current.rotation.y,
        pointer.x * 0.35 - 0.18,
        delta * 3
      );
      phoneRef.current.rotation.x = THREE.MathUtils.lerp(
        phoneRef.current.rotation.x,
        -pointer.y * 0.18,
        delta * 3
      );
    }
    if (tabletRef.current) {
      tabletRef.current.rotation.y = THREE.MathUtils.lerp(
        tabletRef.current.rotation.y,
        pointer.x * 0.25 + 0.25,
        delta * 2.5
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} />
      <pointLight position={[5, 5, 5]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-5, -2, 4]} intensity={1.7} color="#8b5cf6" />

      {/* Background Floating Tablet */}
      <Float speed={1.2} floatIntensity={0.22}>
        <group ref={tabletRef} position={[1.3, -0.1, -1.0]} rotation={[0.05, 0.25, -0.06]}>
          <RoundedBox args={[2.35, 3.05, 0.12]} radius={0.14} smoothness={4}>
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
          </RoundedBox>
          <mesh position={[0, 0, 0.065]}>
            <planeGeometry args={[2.12, 2.82]} />
            <meshBasicMaterial map={tabletTex} />
          </mesh>
        </group>
      </Float>

      {/* Primary Interactive Smartphone */}
      <Float speed={1.6} floatIntensity={0.28}>
        <group ref={phoneRef} position={[-0.7, 0.05, 0.45]} rotation={[0.04, -0.18, 0.03]}>
          <RoundedBox args={[1.65, 3.25, 0.14]} radius={0.18} smoothness={4}>
            <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.18} />
          </RoundedBox>
          <mesh position={[0, 0, 0.075]}>
            <planeGeometry args={[1.48, 3.06]} />
            <meshBasicMaterial map={phoneTex} />
          </mesh>
        </group>
      </Float>
    </>
  );
}
