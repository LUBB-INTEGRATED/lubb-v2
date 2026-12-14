'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { useReducedMotion } from 'motion/react';
import ResilientImage from './ResilientImage';

export type MonolithMode = 'monolith' | 'exploded' | 'astrolabe';

interface LivingMonolithSceneProps {
  mode: MonolithMode;
}

// Module-scoped reusable helpers (zero GC allocations inside render loop)
const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createFlutedNormalBumpTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const flutes = 28;
    for (let x = 0; x < size; x++) {
      const phase = (x / size) * flutes * Math.PI * 2;
      const value = Math.round(((Math.sin(phase) * 0.5 + 0.5) * 0.85 + 0.15) * 255);
      ctx.fillStyle = `rgb(${value},${value},${value})`;
      ctx.fillRect(x, 0, 1, size);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1);
  return texture;
}

function createBrushedMetalRoughnessTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#383838';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const grain = 46 + Math.round(Math.sin(y * 0.7) * 14 + Math.cos(y * 2.3) * 8);
      ctx.fillStyle = `rgb(${grain},${grain},${grain})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 2);
  return texture;
}

function createBasaltStoneTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#181a19';
    ctx.fillRect(0, 0, size, size);
    // Deterministic mineral grain (no external images)
    let seed = 4219;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 4200; i++) {
      const x = Math.floor(nextRand() * size);
      const y = Math.floor(nextRand() * size);
      const shade = 18 + Math.floor(nextRand() * 24);
      ctx.fillStyle = `rgb(${shade},${shade + 1},${shade})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

function createOctagonalMonolithGeometry(
  radius: number,
  height: number,
  bevel: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const sides = 8;
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const sx = Math.cos(angle) * radius * (i % 2 === 0 ? 1.0 : 0.92);
    const sy = Math.sin(angle) * radius * 0.72;
    if (i === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.85,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createArchitecturalArchFrameGeometry(): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  const w = 1.26;
  const h = 2.02;
  const r = 0.22;
  outer.moveTo(-w + r, -h);
  outer.lineTo(w - r, -h);
  outer.lineTo(w, -h + r);
  outer.lineTo(w, h - r);
  outer.lineTo(w - r, h);
  outer.lineTo(-w + r, h);
  outer.lineTo(-w, h - r);
  outer.lineTo(-w, -h + r);
  outer.closePath();

  const hole = new THREE.Path();
  const iw = 0.92;
  const ih = 1.66;
  const ir = 0.14;
  hole.moveTo(-iw + ir, -ih);
  hole.lineTo(iw - ir, -ih);
  hole.lineTo(iw, -ih + ir);
  hole.lineTo(iw, ih - ir);
  hole.lineTo(iw - ir, ih);
  hole.lineTo(-iw + ir, ih);
  hole.lineTo(-iw, ih - ir);
  hole.lineTo(-iw, -ih + ir);
  hole.closePath();
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.038,
    bevelSegments: 3,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

export default function LivingMonolithScene({ mode }: LivingMonolithSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<MonolithMode>(mode);
  const prefersReducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x101111, 0.055);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 8.6);

    // Mandatory studio environment map for realistic brushed brass & fluted glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Procedural Textures (zero external 404 assets)
    const fluteBump = createFlutedNormalBumpTexture();
    const brushedRoughness = createBrushedMetalRoughnessTexture();
    const basaltMap = createBasaltStoneTexture();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    fluteBump.anisotropy = maxAniso;
    brushedRoughness.anisotropy = maxAniso;
    basaltMap.anisotropy = maxAniso;

    // Materials — Calibrated PBR roughness/metalness contrast across LUBB's exact palette
    const emeraldGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#154230'),
      emissive: new THREE.Color('#0c291e'),
      emissiveIntensity: 0.42,
      metalness: 0.08,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      ior: 1.62,
      reflectivity: 0.95,
      transmission: isSoftwareGl ? 0 : 0.58,
      thickness: 1.8,
      attenuationColor: new THREE.Color('#154230'),
      attenuationDistance: 2.2,
      transparent: true,
      opacity: isSoftwareGl ? 0.88 : 1,
      bumpMap: fluteBump,
      bumpScale: 0.065,
      envMapIntensity: 1.35,
    });

    const basaltSteleMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#141615'),
      map: basaltMap,
      roughness: 0.78,
      metalness: 0.16,
      envMapIntensity: 0.75,
    });

    const antiqueGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#A6824A'),
      metalness: 0.94,
      roughness: 0.22,
      roughnessMap: brushedRoughness,
      anisotropy: 0.82,
      anisotropyRotation: Math.PI / 4,
      clearcoat: 0.25,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.45,
    });

    const creamEssenceCoreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E6E2DA'),
      emissive: new THREE.Color('#A6824A'),
      emissiveIntensity: 0.52,
      metalness: 0.4,
      roughness: 0.26,
      clearcoat: 0.6,
      envMapIntensity: 1.2,
    });

    const burgundyAccentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5D1E21'),
      metalness: 0.28,
      roughness: 0.36,
      clearcoat: 0.5,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.0,
    });

    // === 9-PART COMPOSITE ARCHITECTURAL MONOLITH (THREE.Group) ===
    const monolithRoot = new THREE.Group();
    scene.add(monolithRoot);

    // Part 1 & 2: Split Fluted Emerald Monolith Halves (separate smoothly in Exploded mode)
    const upperEmeraldGeo = createOctagonalMonolithGeometry(0.68, 1.36, 0.055);
    const upperEmeraldMesh = new THREE.Mesh(upperEmeraldGeo, emeraldGlassMat);
    upperEmeraldMesh.position.set(0, 0.76, 0);
    upperEmeraldMesh.castShadow = !isSoftwareGl;
    upperEmeraldMesh.receiveShadow = !isSoftwareGl;

    const lowerEmeraldGeo = createOctagonalMonolithGeometry(0.68, 1.36, 0.055);
    const lowerEmeraldMesh = new THREE.Mesh(lowerEmeraldGeo, emeraldGlassMat);
    lowerEmeraldMesh.position.set(0, -0.76, 0);
    lowerEmeraldMesh.castShadow = !isSoftwareGl;
    lowerEmeraldMesh.receiveShadow = !isSoftwareGl;

    // Part 3: Interlocking Honed Obsidian Basalt Architectural Portal Frame
    const portalGeo = createArchitecturalArchFrameGeometry();
    const portalMesh = new THREE.Mesh(portalGeo, basaltSteleMat);
    portalMesh.rotation.y = Math.PI / 7;
    portalMesh.castShadow = !isSoftwareGl;
    portalMesh.receiveShadow = !isSoftwareGl;

    // Part 4: Sculpted Internal "Lubb" (Essence) Faceted Core
    const essenceGeo = new THREE.OctahedronGeometry(0.38, 0);
    essenceGeo.scale(0.85, 1.35, 0.85);
    const essenceMesh = new THREE.Mesh(essenceGeo, creamEssenceCoreMat);

    // Part 5: Deep Burgundy Equatorial Precision Collar (subtle architectural accent)
    const collarGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.075, 8);
    const collarMesh = new THREE.Mesh(collarGeo, burgundyAccentMat);
    collarMesh.rotation.y = Math.PI / 8;

    // Parts 6, 7, 8: Three Concentric Brushed Antique-Gold Astrolabe Gimbal Rings
    const ringOuterGeo = new THREE.TorusGeometry(2.18, 0.036, 18, 128);
    const ringOuter = new THREE.Mesh(ringOuterGeo, antiqueGoldMat);
    ringOuter.rotation.set(0.48, 0.25, 0.22);

    const ringMidGeo = new THREE.TorusGeometry(1.74, 0.028, 16, 112);
    const ringMid = new THREE.Mesh(ringMidGeo, antiqueGoldMat);
    ringMid.rotation.set(-0.62, 0.4, -0.35);

    const ringInnerGeo = new THREE.TorusGeometry(1.32, 0.02, 14, 96);
    const ringInner = new THREE.Mesh(ringInnerGeo, antiqueGoldMat);
    ringInner.rotation.set(1.12, -0.3, 0.48);

    // Part 9: Instanced Architectural Brass Calibration Pins along Outer Astrolabe Ring
    const pinCount = 36;
    const pinGeo = new THREE.BoxGeometry(0.024, 0.14, 0.024);
    const pinInstanced = new THREE.InstancedMesh(pinGeo, antiqueGoldMat, pinCount);
    for (let i = 0; i < pinCount; i++) {
      const angle = (i / pinCount) * Math.PI * 2;
      const r = 2.18;
      _dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      const scaleLen = i % 3 === 0 ? 1.55 : 0.72;
      _dummy.scale.set(1, scaleLen, 1);
      _dummy.updateMatrix();
      pinInstanced.setMatrixAt(i, _dummy.matrix);
    }
    pinInstanced.instanceMatrix.needsUpdate = true;
    pinInstanced.computeBoundingSphere();
    ringOuter.add(pinInstanced);

    monolithRoot.add(
      upperEmeraldMesh,
      lowerEmeraldMesh,
      portalMesh,
      essenceMesh,
      collarMesh,
      ringOuter,
      ringMid,
      ringInner
    );

    // === STUDIO CHIAROSCURO LIGHTING RIG ===
    const hemiLight = new THREE.HemisphereLight(0xe6e2da, 0x154230, 0.75);
    scene.add(hemiLight);

    // Warm Champagne-Gold Key Light
    const keyLight = new THREE.DirectionalLight(0xf3dfc0, 2.75);
    keyLight.position.set(4.5, 5.2, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // Deep Emerald Architectural Rim Light
    const emeraldRim = new THREE.PointLight(0x2d7a59, 9.5, 16, 1.6);
    emeraldRim.position.set(-4.2, -1.6, 2.4);
    scene.add(emeraldRim);

    // Subtle Warm Antique-Gold Back-Right Rim
    const goldRim = new THREE.PointLight(0xc99c58, 7.5, 16, 1.7);
    goldRim.position.set(3.8, 2.8, -3.2);
    scene.add(goldRim);

    // Studio Softbox Panels (skipped on Software WebGL for frame-rate stability)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxEmerald = new THREE.RectAreaLight(0x28694c, 5.5, 4.5, 7.0);
      softboxEmerald.position.set(-5.2, 0.8, 3.5);
      softboxEmerald.lookAt(0, 0, 0);
      scene.add(softboxEmerald);

      const softboxGold = new THREE.RectAreaLight(0xd9b376, 4.0, 3.2, 6.2);
      softboxGold.position.set(5.0, 2.4, 3.0);
      softboxGold.lookAt(0, 0, 0);
      scene.add(softboxGold);
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Responsive Framing: Anchor sculpture artfully right-of-center on desktop, upper-center on mobile
    const applyLayoutFraming = (w: number, h: number) => {
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const isDesktop = w >= 1024;
      if (isDesktop) {
        monolithRoot.position.set(1.55, 0.12, 0);
        monolithRoot.scale.setScalar(1.04);
      } else if (w >= 640) {
        monolithRoot.position.set(0.55, 0.52, 0);
        monolithRoot.scale.setScalar(0.86);
      } else {
        monolithRoot.position.set(0, 0.78, 0);
        monolithRoot.scale.setScalar(0.72);
      }
    };

    applyLayoutFraming(width, height);

    // Smooth interaction & visibility state
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let scrollTarget = 0;
    let scrollSmooth = 0;
    let isVisible = true;
    let hasSignaledReady = false;
    let disposed = false;
    let frameId = 0;

    const onPointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.targetY = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollTarget = Math.max(0, Math.min(1, window.scrollY / vh));
    };

    const onResize = () => {
      if (!container) return;
      applyLayoutFraming(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight
      );
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      hasSignaledReady = false;
      setWebglReady(false);
    };
    const onContextRestored = () => {
      hasSignaledReady = true;
      setWebglReady(true);
    };

    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    // Kinematic state values damped smoothly per-frame
    let currentExplode = 0;
    let currentRingSpread = 1;
    let currentPortalYaw = Math.PI / 7;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 3.2, delta);
        pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 3.2, delta);
        scrollSmooth = THREE.MathUtils.damp(scrollSmooth, scrollTarget, 4.0, delta);

        const activeMode = modeRef.current;
        const targetExplode =
          activeMode === 'exploded' ? 0.62 : scrollSmooth * 0.42;
        const targetRingSpread =
          activeMode === 'astrolabe' ? 1.24 : activeMode === 'exploded' ? 1.12 : 1.0;
        const targetPortalYaw =
          activeMode === 'astrolabe'
            ? Math.PI / 2.2
            : activeMode === 'exploded'
              ? -Math.PI / 5
              : Math.PI / 7;

        currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 3.4, delta);
        currentRingSpread = THREE.MathUtils.damp(currentRingSpread, targetRingSpread, 3.0, delta);
        currentPortalYaw = THREE.MathUtils.damp(currentPortalYaw, targetPortalYaw, 2.8, delta);

        // Weighted architectural poise + pointer gravity
        monolithRoot.rotation.y = elapsed * 0.14 + pointer.x * 0.42;
        monolithRoot.rotation.x = Math.sin(elapsed * 0.35) * 0.05 - pointer.y * 0.24;

        // Vertical layer separation (reveals luminous Lubb essence core inside)
        upperEmeraldMesh.position.y = 0.76 + currentExplode * 0.85;
        lowerEmeraldMesh.position.y = -0.76 - currentExplode * 0.85;
        upperEmeraldMesh.rotation.y = elapsed * 0.1;
        lowerEmeraldMesh.rotation.y = -elapsed * 0.1;

        portalMesh.rotation.y = currentPortalYaw + Math.sin(elapsed * 0.25) * 0.08;
        portalMesh.position.z = -currentExplode * 0.48;

        essenceMesh.rotation.y = -elapsed * 0.45;
        essenceMesh.rotation.z = Math.sin(elapsed * 0.5) * 0.18;
        const essenceScale = 1 + currentExplode * 0.28 + Math.sin(elapsed * 1.4) * 0.03;
        essenceMesh.scale.setScalar(essenceScale);

        collarMesh.rotation.y = elapsed * 0.22;
        collarMesh.scale.setScalar(1 + currentExplode * 0.16);

        // Concentric astrolabe counter-rotation
        const ringBoost = activeMode === 'astrolabe' ? 1.85 : 1.0;
        ringOuter.rotation.z = 0.22 + elapsed * 0.12 * ringBoost;
        ringOuter.rotation.x = 0.48 + pointer.y * 0.18;
        ringOuter.scale.setScalar(currentRingSpread);

        ringMid.rotation.y = 0.4 - elapsed * 0.18 * ringBoost;
        ringMid.rotation.x = -0.62 - pointer.x * 0.16;
        ringMid.scale.setScalar(currentRingSpread);

        ringInner.rotation.x = 1.12 + elapsed * 0.24 * ringBoost;
        ringInner.rotation.z = 0.48 + elapsed * 0.14 * ringBoost;
        ringInner.scale.setScalar(currentRingSpread);

        // Key light subtly tracks cursor for living metallic reflections across brushed gold
        keyLight.position.x = 4.5 + pointer.x * 2.4;
        keyLight.position.y = 5.2 - pointer.y * 1.6;

        renderer.render(scene, camera);
        if (!hasSignaledReady) {
          hasSignaledReady = true;
          setWebglReady(true);
        }
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    frameId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      // Full GPU memory disposal
      upperEmeraldGeo.dispose();
      lowerEmeraldGeo.dispose();
      portalGeo.dispose();
      essenceGeo.dispose();
      collarGeo.dispose();
      ringOuterGeo.dispose();
      ringMidGeo.dispose();
      ringInnerGeo.dispose();
      pinGeo.dispose();

      emeraldGlassMat.dispose();
      basaltSteleMat.dispose();
      antiqueGoldMat.dispose();
      creamEssenceCoreMat.dispose();
      burgundyAccentMat.dispose();

      fluteBump.dispose();
      brushedRoughness.dispose();
      basaltMap.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  const showStaticFallback = prefersReducedMotion || !webglReady;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Atmospheric Emerald Depth Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_46%,rgba(21,66,48,0.34)_0%,rgba(16,17,17,0.92)_64%,#101111_100%)]" />

      {/* Graceful Art-Directed Static Fallback (instant LCP before WebGL mounts & for reduced motion) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          showStaticFallback ? 'opacity-85' : 'opacity-0'
        }`}
      >
        <ResilientImage
          src="/images/lubb_hero_sculpture_1797278127189.jpg"
          alt="Sculpted fluted emerald glass monolith and brushed antique gold architectural rings"
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-right"
          fallbackAccent="emerald"
        />
      </div>

      {/* Isolated Three.js WebGL Mount Container (never unmounts on React UI updates) */}
      {!prefersReducedMotion && (
        <div
          ref={mountRef}
          className={`absolute inset-0 transition-opacity duration-700 ${
            webglReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
