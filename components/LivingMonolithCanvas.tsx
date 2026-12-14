'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  kind: 'core' | 'ring-gold' | 'ring-emerald' | 'rib';
  size: number;
  phase: number;
}

interface Edge3D {
  a: number;
  b: number;
  kind: 'core' | 'frame';
}

function buildArchitecturalMonolith(): {
  points: Point3D[];
  edges: Edge3D[];
} {
  const points: Point3D[] = [];
  const edges: Edge3D[] = [];

  // 1. Primary Architectural Faceted Monolith (elongated crystalline octahedron prism)
  const coreVertices: [number, number, number][] = [
    [0, -1.65, 0], // Top apex (0)
    [0, 1.65, 0], // Bottom apex (1)
    [0.86, -0.52, 0.42], // Upper-right-front (2)
    [-0.86, -0.52, 0.42], // Upper-left-front (3)
    [-0.86, -0.52, -0.42], // Upper-left-back (4)
    [0.86, -0.52, -0.42], // Upper-right-back (5)
    [0.86, 0.52, 0.42], // Lower-right-front (6)
    [-0.86, 0.52, 0.42], // Lower-left-front (7)
    [-0.86, 0.52, -0.42], // Lower-left-back (8)
    [0.86, 0.52, -0.42], // Lower-right-back (9)
  ];

  coreVertices.forEach(([x, y, z], i) => {
    points.push({ x, y, z, kind: 'core', size: 2.4, phase: i * 0.4 });
  });

  const corePairs: [number, number][] = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 6], [1, 7], [1, 8], [1, 9],
    [2, 3], [3, 4], [4, 5], [5, 2],
    [6, 7], [7, 8], [8, 9], [9, 6],
    [2, 6], [3, 7], [4, 8], [5, 9],
    [2, 7], [4, 9], // Subtle internal structural bracing
  ];
  corePairs.forEach(([a, b]) => edges.push({ a, b, kind: 'core' }));

  // Subdivide monolith edges with architectural calibration particles
  corePairs.forEach(([a, b], edgeIdx) => {
    const va = coreVertices[a];
    const vb = coreVertices[b];
    const steps = 11;
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      points.push({
        x: va[0] + (vb[0] - va[0]) * t,
        y: va[1] + (vb[1] - va[1]) * t,
        z: va[2] + (vb[2] - va[2]) * t,
        kind: edgeIdx % 3 === 0 ? 'ring-gold' : 'ring-emerald',
        size: 1.15,
        phase: (edgeIdx + s) * 0.28,
      });
    }
  });

  // 2. Inner Fluted Emerald Architectural Ribs (vertical light planes)
  for (let col = 0; col < 12; col++) {
    const angle = (col / 12) * Math.PI * 2;
    const radius = 0.54;
    for (let row = -7; row <= 7; row++) {
      const y = row * 0.145;
      const taper = 1 - Math.abs(y) / 1.9;
      points.push({
        x: Math.cos(angle) * radius * taper,
        y,
        z: Math.sin(angle) * radius * taper,
        kind: 'rib',
        size: 1.05,
        phase: col * 0.5 + row * 0.18,
      });
    }
  }

  // 3. Concentric Precision Astrolabe / Architectural Rings (tilted planes)
  const addTiltedRing = (
    radius: number,
    count: number,
    tiltX: number,
    tiltZ: number,
    kind: 'ring-gold' | 'ring-emerald'
  ) => {
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);
    const cosZ = Math.cos(tiltZ);
    const sinZ = Math.sin(tiltZ);

    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const rx = Math.cos(theta) * radius;
      const ry = 0;
      const rz = Math.sin(theta) * radius;

      // Tilt around X
      const y1 = ry * cosX - rz * sinX;
      const z1 = ry * sinX + rz * cosX;
      // Tilt around Z
      const x2 = rx * cosZ - y1 * sinZ;
      const y2 = rx * sinZ + y1 * cosZ;

      points.push({
        x: x2,
        y: y2,
        z: z1,
        kind,
        size: i % 8 === 0 ? 2.1 : 1.0,
        phase: theta * 2,
      });
    }
  };

  addTiltedRing(1.52, 96, 0.42, 0.34, 'ring-gold');
  addTiltedRing(1.78, 108, -0.58, -0.26, 'ring-emerald');
  addTiltedRing(1.18, 64, 1.08, 0.18, 'ring-gold');

  // 4. Subtle Outer Architectural Meridian Frame (4 cardinal nodes)
  const outerOffset = points.length;
  const frameRadius = 2.05;
  const frameCoords: [number, number, number][] = [
    [0, -frameRadius, 0],
    [frameRadius, 0, 0],
    [0, frameRadius, 0],
    [-frameRadius, 0, 0],
  ];
  frameCoords.forEach(([x, y, z], i) => {
    points.push({ x, y, z, kind: 'core', size: 1.8, phase: i * 1.1 });
  });
  edges.push(
    { a: outerOffset, b: outerOffset + 1, kind: 'frame' },
    { a: outerOffset + 1, b: outerOffset + 2, kind: 'frame' },
    { a: outerOffset + 2, b: outerOffset + 3, kind: 'frame' },
    { a: outerOffset + 3, b: outerOffset, kind: 'frame' }
  );

  return { points, edges };
}

export default function LivingMonolithCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { points, edges } = buildArchitecturalMonolith();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let scrollFactor = 0;

    // Smooth pointer state (normalized -1..1)
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onPointerMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollFactor = Math.max(0, Math.min(1, window.scrollY / vh));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapper);

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const projected = new Array<{
      sx: number;
      sy: number;
      z: number;
      scale: number;
      point: Point3D;
    }>(points.length);

    const startTime = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible || width === 0 || height === 0) return;

      const t = (now - startTime) * 0.00032;
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      // Center monolith right-of-center on desktop, balanced center on mobile
      const isDesktop = width >= 1024;
      const cx = isDesktop ? width * 0.64 : width * 0.5;
      const cy = isDesktop ? height * 0.45 : height * 0.36;
      const baseScale = Math.min(width, height) * (isDesktop ? 0.255 : 0.21);

      // Gentle radial emerald ambient illumination behind the monolith
      const glow = ctx.createRadialGradient(cx, cy, baseScale * 0.1, cx, cy, baseScale * 2.5);
      glow.addColorStop(0, 'rgba(21, 66, 48, 0.42)');
      glow.addColorStop(0.55, 'rgba(21, 66, 48, 0.12)');
      glow.addColorStop(1, 'rgba(16, 17, 17, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Rotation angles driven by steady architectural poise + subtle pointer tilt
      const rotY = t * 0.85 + pointer.x * 0.45;
      const rotX = 0.24 + Math.sin(t * 0.6) * 0.08 - pointer.y * 0.28;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Controlled expansion on scroll without losing geometry
      const expansion = 1 + scrollFactor * 0.36;
      const cameraDistance = 5.4;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const breath = 1 + Math.sin(t * 2.4 + p.phase) * 0.015;
        const px = p.x * expansion * breath;
        const py = p.y * expansion * breath;
        const pz = p.z * expansion * breath;

        // Rotate Y then X
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const perspective = cameraDistance / (cameraDistance - z2);
        const sx = cx + x1 * baseScale * perspective;
        const sy = cy + y2 * baseScale * perspective;

        projected[i] = { sx, sy, z: z2, scale: perspective, point: p };
      }

      // Draw crisp architectural edges first
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const a = projected[e.a];
        const b = projected[e.b];
        const avgZ = (a.z + b.z) * 0.5;
        const depthAlpha = Math.max(0.08, Math.min(0.65, (avgZ + 2.2) / 4.2));

        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.lineWidth = e.kind === 'core' ? 0.95 : 0.65;
        ctx.strokeStyle =
          e.kind === 'core'
            ? `rgba(166, 130, 74, ${depthAlpha * 0.62})`
            : `rgba(50, 96, 68, ${depthAlpha * 0.45})`;
        ctx.stroke();
      }

      // Sort back-to-front for subtle depth occlusion
      const sortedIndices = points.map((_, idx) => idx);
      sortedIndices.sort((i, j) => projected[i].z - projected[j].z);

      const pointerScreenX = (pointer.x * 0.5 + 0.5) * width;
      const pointerScreenY = (pointer.y * 0.5 + 0.5) * height;

      for (let k = 0; k < sortedIndices.length; k++) {
        const item = projected[sortedIndices[k]];
        const depthNorm = Math.max(0, Math.min(1, (item.z + 2.1) / 4.2));
        const dx = item.sx - pointerScreenX;
        const dy = item.sy - pointerScreenY;
        const dist = Math.hypot(dx, dy);
        const proximityGlow = Math.max(0, 1 - dist / 240);

        const radius = Math.max(
          0.6,
          item.point.size * item.scale * (0.72 + depthNorm * 0.45 + proximityGlow * 0.35)
        );

        let fill: string;
        if (item.point.kind === 'core') {
          fill = `rgba(230, 226, 218, ${0.42 + depthNorm * 0.52})`;
        } else if (item.point.kind === 'ring-gold') {
          fill = `rgba(166, 130, 74, ${0.22 + depthNorm * 0.68 + proximityGlow * 0.2})`;
        } else if (item.point.kind === 'rib') {
          fill = `rgba(50, 96, 68, ${0.18 + depthNorm * 0.62 + proximityGlow * 0.25})`;
        } else {
          fill = `rgba(38, 91, 67, ${0.16 + depthNorm * 0.58 + proximityGlow * 0.25})`;
        }

        ctx.beginPath();
        ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {prefersReducedMotion ? (
        /* Graceful Static Architectural SVG Monolith for Reduced Motion */
        <div className="flex h-full w-full items-center justify-center lg:justify-end lg:pr-[12%]">
          <svg
            viewBox="0 0 420 420"
            className="h-[340px] w-[340px] opacity-80 md:h-[480px] md:w-[480px]"
            fill="none"
          >
            <circle cx="210" cy="210" r="168" stroke="#154230" strokeWidth="1" strokeDasharray="3 7" />
            <ellipse cx="210" cy="210" rx="152" ry="64" stroke="#A6824A" strokeWidth="0.9" transform="rotate(-24 210 210)" />
            <ellipse cx="210" cy="210" rx="170" ry="72" stroke="#326044" strokeWidth="0.85" transform="rotate(28 210 210)" />
            <polygon points="210,48 292,158 292,262 210,372 128,262 128,158" stroke="#A6824A" strokeWidth="1.1" />
            <line x1="210" y1="48" x2="210" y2="372" stroke="#326044" strokeWidth="0.8" />
            <line x1="128" y1="158" x2="292" y2="158" stroke="#A6824A" strokeWidth="0.7" />
            <line x1="128" y1="262" x2="292" y2="262" stroke="#A6824A" strokeWidth="0.7" />
            <circle cx="210" cy="48" r="3" fill="#E6E2DA" />
            <circle cx="210" cy="372" r="3" fill="#E6E2DA" />
          </svg>
        </div>
      ) : (
        <canvas ref={canvasRef} className="h-full w-full" />
      )}
    </div>
  );
}
