'use client';

import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function LabelSprite({
  text,
  subtext,
  position = [0, 0, 0],
  scale = [1.55, 0.52, 1],
  active = false,
  accentColor = '#38bdf8',
  onClick,
}: {
  text: string;
  subtext?: string;
  position?: [number, number, number];
  scale?: [number, number, number];
  active?: boolean;
  accentColor?: string;
  onClick?: () => void;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = subtext ? 176 : 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const pad = 10;
      const w = canvas.width - pad * 2;
      const h = canvas.height - pad * 2;

      drawRoundRect(ctx, pad, pad, w, h, 28);
      ctx.fillStyle = active ? 'rgba(14, 116, 144, 0.92)' : 'rgba(6, 11, 22, 0.9)';
      ctx.fill();

      ctx.lineWidth = active ? 4 : 2.5;
      ctx.strokeStyle = active ? '#67e8f9' : accentColor;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
      ctx.fillText(text, canvas.width / 2, subtext ? canvas.height * 0.38 : canvas.height / 2, w - 32);

      if (subtext) {
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '500 24px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText(subtext, canvas.width / 2, canvas.height * 0.7, w - 32);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [text, subtext, active, accentColor]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <sprite
      position={position}
      scale={scale}
      onClick={
        onClick
          ? (e) => {
              e.stopPropagation();
              onClick();
            }
          : undefined
      }
      onPointerOver={
        onClick
          ? (e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }
          : undefined
      }
      onPointerOut={
        onClick
          ? () => {
              document.body.style.cursor = 'auto';
            }
          : undefined
      }
    >
      <spriteMaterial map={texture} transparent depthWrite={false} />
    </sprite>
  );
}

export function CodeCardMesh({
  title,
  lines,
  position,
  width = 1.65,
  height = 0.98,
}: {
  title: string;
  lines: string[];
  position: [number, number, number];
  width?: number;
  height?: number;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 304;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawRoundRect(ctx, 4, 4, 504, 296, 22);
      ctx.fillStyle = 'rgba(7, 13, 26, 0.94)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
      ctx.stroke();

      // Header bar
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.fillRect(14, 14, 484, 52);
      ctx.fillStyle = '#67e8f9';
      ctx.font = 'bold 26px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, 28, 40);

      // Status dots
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(445, 40, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8b5cf6';
      ctx.beginPath();
      ctx.arc(470, 40, 7, 0, Math.PI * 2);
      ctx.fill();

      // Code lines
      ctx.font = '500 23px ui-monospace, SFMono-Regular, monospace';
      ctx.fillStyle = '#cbd5e1';
      lines.forEach((line, idx) => {
        ctx.fillText(line, 28, 108 + idx * 54, 456);
      });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [title, lines]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[width, height, 0.04]} />
        <meshStandardMaterial color="#091121" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[width - 0.04, height - 0.04]} />
        <meshBasicMaterial map={texture} transparent />
      </mesh>
    </group>
  );
}
