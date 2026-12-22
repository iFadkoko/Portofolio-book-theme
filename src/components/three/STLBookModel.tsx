'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { PageId, PaperTextureVariant } from '@/types/portfolio';

export type BookPhase =
  | 'closed'
  | 'opening'
  | 'open'
  | 'flipping'
  | 'inspecting';

export interface BookAnimationSharedState {
  /** 0 = fully closed, 1 = cover fully open */
  openProgress: number;
  /** 0 = closed showcase camera, 1 = overhead open-spread reading camera */
  cameraZoom: number;
  /** 0..1 progress of active page-flip transition */
  flipProgress: number;
  /** Whether a page flip is currently animating */
  isFlipping: boolean;
}

export const BOOK_MODEL_PATHS = {
  coverLeft: '/models/book-cover-left.stl',
  coverRight: '/models/book-cover-right.stl',
  spine: '/models/book-spine.stl',
  pagesBlock: '/models/book-pages-block.stl',
  flipPage: '/models/book-flip-page.stl',
} as const;

const PAPER_TEXTURE_PATHS = {
  linen: '/assets/paper-textures/paper-linen-pressed.webp',
  vintage: '/assets/paper-textures/paper-vintage-aged.webp',
  cream: '/assets/paper-textures/paper-cream-cotton.webp',
} as const;

const PAPER_TINT_BY_VARIANT: Record<PaperTextureVariant, string> = {
  cream: '#f6ecda',
  vintage: '#efe2cb',
  grid: '#f5efe2',
  kraft: '#e3cea9',
  linen: '#f3ebde',
  watercolor: '#f4ece0',
};

const OPENING_DURATION = 2.45;
const FLIP_DURATION = 0.78;
// Coplanar open cover angle so left cover rests cleanly under the mirrored left pages block
const COVER_OPEN_ANGLE = Math.PI;
const SPINE_OPEN_ANGLE = Math.PI * 0.5;
const FLIP_END_ANGLE = Math.PI * 0.992;

const INTRO_CASCADE_COUNT = 6;
const TURN_CASCADE_COUNT = 3;
const LEFT_STACK_COUNT = 2;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

/**
 * Welds duplicate position+normal+uv vertices into an indexed BufferGeometry.
 * Run AFTER computing normals & UVs so sharp bevels stay crisp while smooth
 * surfaces share GPU vertex indices (cutting VRAM & vertex shader work).
 */
function indexGeometry(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  const pos = geo.getAttribute('position');
  if (!pos || pos.count === 0) return geo;

  try {
    const merged = mergeVertices(geo, 1e-4);
    merged.computeBoundingSphere();
    geo.dispose();
    return merged;
  } catch {
    geo.computeBoundingSphere();
    return geo;
  }
}

/**
 * Generates clean box-projected UVs on a BufferGeometry so paper/linen textures
 * map naturally across STL meshes (which do not store UV coordinates).
 * Never calls geometry.center() — preserves the Blender spine hinge at X=0, Y=0.
 */
function prepareSTLGeometry(
  source: THREE.BufferGeometry,
  uvScale = 0.42
): THREE.BufferGeometry {
  const geo = source.clone();

  if (!geo.getAttribute('normal')) {
    geo.computeVertexNormals();
  }

  const pos = geo.getAttribute('position');
  const norm = geo.getAttribute('normal');
  const uvs = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const nz = Math.abs(norm.getZ(i));

    let u: number;
    let v: number;

    if (ny >= nx && ny >= nz) {
      u = x * uvScale;
      v = z * uvScale;
    } else if (nx >= ny && nx >= nz) {
      u = z * uvScale;
      v = y * uvScale;
    } else {
      u = x * uvScale;
      v = y * uvScale;
    }

    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }

  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return indexGeometry(geo);
}

/**
 * Mirrors the right pages block across the spine hinge plane (X = 0)
 * while reversing triangle winding so normals remain outward-facing.
 * Preserves the exact deckle-edge strata and spine dip on the left side.
 */
function buildMirroredPagesBlockGeometry(
  source: THREE.BufferGeometry
): THREE.BufferGeometry {
  const base = source.index ? source.toNonIndexed() : source.clone();
  const posAttr = base.getAttribute('position');
  const mirrored = new Float32Array(posAttr.count * 3);

  for (let i = 0; i < posAttr.count; i += 3) {
    // Vertex 0 (mirrored X)
    mirrored[i * 3] = -posAttr.getX(i);
    mirrored[i * 3 + 1] = posAttr.getY(i);
    mirrored[i * 3 + 2] = posAttr.getZ(i);

    // Swap vertex 1 and vertex 2 to keep outward triangle winding
    mirrored[(i + 1) * 3] = -posAttr.getX(i + 2);
    mirrored[(i + 1) * 3 + 1] = posAttr.getY(i + 2);
    mirrored[(i + 1) * 3 + 2] = posAttr.getZ(i + 2);

    mirrored[(i + 2) * 3] = -posAttr.getX(i + 1);
    mirrored[(i + 2) * 3 + 1] = posAttr.getY(i + 1);
    mirrored[(i + 2) * 3 + 2] = posAttr.getZ(i + 1);
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(mirrored, 3));
  out.computeVertexNormals();
  base.dispose();

  const prepared = prepareSTLGeometry(out, 0.42);
  out.dispose();
  return prepared;
}

/**
 * Generates planar top-down UVs across a single flipping folio sheet
 * (X: 0..2.04, Z: -1.44..1.44) so our printed editorial page texture
 * maps neatly onto each flipping page.
 */
function prepareFlipPageGeometry(
  source: THREE.BufferGeometry
): THREE.BufferGeometry {
  const geo = source.clone();
  if (!geo.getAttribute('normal')) {
    geo.computeVertexNormals();
  }

  const pos = geo.getAttribute('position');
  const uvs = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    uvs[i * 2] = THREE.MathUtils.clamp(x / 2.04, 0, 1);
    uvs[i * 2 + 1] = THREE.MathUtils.clamp(1 - (z + 1.44) / 2.88, 0, 1);
  }

  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return indexGeometry(geo);
}

/**
 * Procedural 512x768 printed editorial page CanvasTexture applied to the
 * flipping 3D folio leaves so page turns evoke real printed book sheets.
 */
function createEditorialPageTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#e6d6bc');
  grad.addColorStop(0.08, '#f6ecda');
  grad.addColorStop(0.92, '#faf3e5');
  grad.addColorStop(1, '#ede0c8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);

  ctx.fillStyle = 'rgba(102, 83, 68, 0.045)';
  for (let i = 0; i < 650; i++) {
    const px = (i * 73) % 512;
    const py = (i * 197 + Math.floor(i / 7) * 19) % 768;
    ctx.fillRect(px, py, 2, 1);
  }

  ctx.strokeStyle = 'rgba(107, 39, 55, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, 440, 696);

  ctx.strokeStyle = 'rgba(176, 138, 75, 0.28)';
  ctx.lineWidth = 1;
  ctx.strokeRect(46, 46, 420, 676);

  ctx.fillStyle = 'rgba(107, 39, 55, 0.34)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('—  ✦  —', 256, 82);

  ctx.strokeStyle = 'rgba(61, 47, 38, 0.2)';
  ctx.beginPath();
  ctx.moveTo(74, 102);
  ctx.lineTo(438, 102);
  ctx.stroke();

  ctx.fillStyle = 'rgba(36, 27, 21, 0.16)';
  ctx.fillRect(74, 130, 210, 18);
  ctx.fillStyle = 'rgba(107, 39, 55, 0.14)';
  ctx.fillRect(74, 158, 128, 7);

  for (let row = 0; row < 22; row++) {
    const y = 200 + row * 21;
    if (row === 6 || row === 14) continue;
    const lineWidth =
      row % 5 === 4 ? 235 : row % 3 === 0 ? 346 : 362 - ((row * 17) % 34);
    ctx.fillStyle =
      row === 0 ? 'rgba(36, 27, 21, 0.14)' : 'rgba(61, 47, 38, 0.085)';
    ctx.fillRect(74, y, lineWidth, 4.5);
  }

  ctx.strokeStyle = 'rgba(176, 138, 75, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(74, 520, 165, 110);
  ctx.fillStyle = 'rgba(234, 222, 201, 0.55)';
  ctx.fillRect(75, 521, 163, 108);

  for (let row = 0; row < 5; row++) {
    ctx.fillStyle = 'rgba(61, 47, 38, 0.09)';
    ctx.fillRect(256, 534 + row * 19, 175 - (row % 2) * 28, 4.5);
  }

  ctx.strokeStyle = 'rgba(61, 47, 38, 0.18)';
  ctx.beginPath();
  ctx.moveTo(74, 676);
  ctx.lineTo(438, 676);
  ctx.stroke();

  ctx.fillStyle = 'rgba(102, 83, 68, 0.32)';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('CARNET DE PORTFOLIO', 256, 704);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Zero-cost 256x256 procedural soft radial shadow plane replacing
 * drei <ContactShadows> (eliminates expensive per-frame FBO blur passes).
 */
function createSoftShadowTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(128, 128, 28, 128, 128, 126);
  grad.addColorStop(0, 'rgba(9, 4, 2, 0.72)');
  grad.addColorStop(0.55, 'rgba(11, 5, 3, 0.42)');
  grad.addColorStop(0.82, 'rgba(12, 6, 3, 0.12)');
  grad.addColorStop(1, 'rgba(12, 6, 3, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

interface CoverSplitGeometries {
  leather: THREE.BufferGeometry;
  brass: THREE.BufferGeometry;
  innerLinen: THREE.BufferGeometry;
}

function buildSubGeometry(
  positions: number[],
  normals: number[],
  uvScale = 0.48
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return prepareSTLGeometry(geo, uvScale);
}

/**
 * Splits a sculpted cover STL into three non-overlapping material meshes:
 * - leather: beveled board, French joint grooves, turn-in rim
 * - brass: embossed medallion, title cartouche, corner clasps, rivets, fore-edge lug
 * - innerLinen: recessed interior endpaper exposed when the front cover opens
 */
function splitCoverGeometry(
  source: THREE.BufferGeometry,
  side: 'front' | 'back'
): CoverSplitGeometries {
  const base = source.index ? source.toNonIndexed() : source.clone();
  if (!base.getAttribute('normal')) {
    base.computeVertexNormals();
  }

  const pos = base.getAttribute('position');
  const norm = base.getAttribute('normal');

  const leatherPos: number[] = [];
  const leatherNorm: number[] = [];
  const brassPos: number[] = [];
  const brassNorm: number[] = [];
  const innerPos: number[] = [];
  const innerNorm: number[] = [];

  for (let i = 0; i < pos.count; i += 3) {
    const x0 = pos.getX(i);
    const y0 = pos.getY(i);
    const z0 = pos.getZ(i);
    const x1 = pos.getX(i + 1);
    const y1 = pos.getY(i + 1);
    const z1 = pos.getZ(i + 1);
    const x2 = pos.getX(i + 2);
    const y2 = pos.getY(i + 2);
    const z2 = pos.getZ(i + 2);

    const nx0 = norm.getX(i);
    const ny0 = norm.getY(i);
    const nz0 = norm.getZ(i);
    const nx1 = norm.getX(i + 1);
    const ny1 = norm.getY(i + 1);
    const nz1 = norm.getZ(i + 1);
    const nx2 = norm.getX(i + 2);
    const ny2 = norm.getY(i + 2);
    const nz2 = norm.getZ(i + 2);

    const cx = (x0 + x1 + x2) / 3;
    const cy = (y0 + y1 + y2) / 3;
    const avgNy = (ny0 + ny1 + ny2) / 3;

    const isBrass =
      side === 'front'
        ? cy >= 0.2435 || cx > 2.185
        : cy <= -0.2435 || cx > 2.185;

    const isInnerLinen =
      side === 'front'
        ? avgNy < -0.5 && cy < 0.18
        : avgNy > 0.5 && cy > -0.18;

    const targetPos = isBrass
      ? brassPos
      : isInnerLinen
        ? innerPos
        : leatherPos;
    const targetNorm = isBrass
      ? brassNorm
      : isInnerLinen
        ? innerNorm
        : leatherNorm;

    targetPos.push(x0, y0, z0, x1, y1, z1, x2, y2, z2);
    targetNorm.push(nx0, ny0, nz0, nx1, ny1, nz1, nx2, ny2, nz2);
  }

  base.dispose();

  return {
    leather: buildSubGeometry(leatherPos, leatherNorm, 0.55),
    brass: buildSubGeometry(brassPos, brassNorm, 0.8),
    innerLinen: buildSubGeometry(innerPos, innerNorm, 0.5),
  };
}

export interface STLBookModelProps {
  phase: BookPhase;
  activePage: PageId;
  paperVariant?: PaperTextureVariant;
  flipSignal: number;
  flipDirection: 1 | -1;
  animationStateRef: React.MutableRefObject<BookAnimationSharedState>;
  /** Subtle 3D corner leaf hover lift when hovering Next / Prev controls. */
  cornerPeek?: 'next' | 'prev' | null;
  /** Subtle ~6.5° cover invitation peek when hovering the closed tome or Open Book CTA. */
  closedHoverPeek?: boolean;
  /** Smooth drag-to-inspect tilt offsets applied while the book is closed. */
  closedDragTiltRef?: React.MutableRefObject<{ rx: number; ry: number }>;
  /** Toggle shadow casting according to active client graphics tier. */
  shadowsEnabled?: boolean;
  /** Fired once all 5 STL meshes & textures are loaded, indexed, and mounted. */
  onModelReady?: () => void;
  onBookClick?: () => void;
  onOpeningComplete?: () => void;
  onPageFlipComplete?: () => void;
}

export function STLBookModel({
  phase,
  activePage,
  paperVariant = 'cream',
  flipSignal,
  flipDirection,
  animationStateRef,
  cornerPeek = null,
  closedHoverPeek = false,
  closedDragTiltRef,
  shadowsEnabled = true,
  onModelReady,
  onBookClick,
  onOpeningComplete,
  onPageFlipComplete,
}: STLBookModelProps) {
  const [coverLeftRaw, coverRightRaw, spineRaw, pagesBlockRaw, flipPageRaw] =
    useLoader(STLLoader, [
      BOOK_MODEL_PATHS.coverLeft,
      BOOK_MODEL_PATHS.coverRight,
      BOOK_MODEL_PATHS.spine,
      BOOK_MODEL_PATHS.pagesBlock,
      BOOK_MODEL_PATHS.flipPage,
    ]);

  const rawTextures = useTexture(PAPER_TEXTURE_PATHS);

  const textures = useMemo(() => {
    const configure = (tex: THREE.Texture, repeatX: number, repeatY: number) => {
      const cloned = tex.clone();
      cloned.wrapS = THREE.RepeatWrapping;
      cloned.wrapT = THREE.RepeatWrapping;
      cloned.repeat.set(repeatX, repeatY);
      cloned.colorSpace = THREE.SRGBColorSpace;
      cloned.anisotropy = 4;
      cloned.needsUpdate = true;
      return cloned;
    };

    return {
      leatherBump: configure(rawTextures.linen, 3.2, 3.2),
      innerLinen: configure(rawTextures.linen, 1.5, 1.5),
      vintagePaper: configure(rawTextures.vintage, 1.2, 1.2),
      creamPaper: configure(rawTextures.cream, 1.15, 1.15),
      editorialPage: createEditorialPageTexture(),
      softShadow: createSoftShadowTexture(),
    };
  }, [rawTextures]);

  useEffect(() => {
    return () => {
      textures.leatherBump.dispose();
      textures.innerLinen.dispose();
      textures.vintagePaper.dispose();
      textures.creamPaper.dispose();
      textures.editorialPage?.dispose();
      textures.softShadow?.dispose();
    };
  }, [textures]);

  const geometries = useMemo(() => {
    return {
      coverLeft: splitCoverGeometry(coverLeftRaw, 'front'),
      coverRight: splitCoverGeometry(coverRightRaw, 'back'),
      spine: prepareSTLGeometry(spineRaw, 0.55),
      pagesBlock: prepareSTLGeometry(pagesBlockRaw, 0.42),
      mirroredPagesBlock: buildMirroredPagesBlockGeometry(pagesBlockRaw),
      flipPage: prepareFlipPageGeometry(flipPageRaw),
    };
  }, [coverLeftRaw, coverRightRaw, spineRaw, pagesBlockRaw, flipPageRaw]);

  useEffect(() => {
    return () => {
      geometries.coverLeft.leather.dispose();
      geometries.coverLeft.brass.dispose();
      geometries.coverLeft.innerLinen.dispose();
      geometries.coverRight.leather.dispose();
      geometries.coverRight.brass.dispose();
      geometries.coverRight.innerLinen.dispose();
      geometries.spine.dispose();
      geometries.pagesBlock.dispose();
      geometries.mirroredPagesBlock.dispose();
      geometries.flipPage.dispose();
    };
  }, [geometries]);

  const flipMap = textures.editorialPage ?? textures.creamPaper;

  // Shared memoized materials to minimize GPU shader duplicates & draw state switches
  const materials = useMemo(() => {
    return {
      leatherFront: new THREE.MeshStandardMaterial({
        color: '#4e1d29',
        roughness: 0.68,
        metalness: 0.08,
        bumpMap: textures.leatherBump,
        bumpScale: 0.016,
      }),
      leatherBack: new THREE.MeshStandardMaterial({
        color: '#4a1b26',
        roughness: 0.7,
        metalness: 0.08,
        bumpMap: textures.leatherBump,
        bumpScale: 0.016,
      }),
      leatherSpine: new THREE.MeshStandardMaterial({
        color: '#461924',
        roughness: 0.64,
        metalness: 0.1,
        bumpMap: textures.leatherBump,
        bumpScale: 0.02,
      }),
      brass: new THREE.MeshStandardMaterial({
        color: '#cfa355',
        roughness: 0.26,
        metalness: 0.86,
        emissive: '#3b2609',
        emissiveIntensity: 0.14,
      }),
      innerLinen: new THREE.MeshStandardMaterial({
        color: '#ebe0cc',
        map: textures.innerLinen,
        roughness: 0.92,
        metalness: 0.0,
      }),
      pageBlock: new THREE.MeshStandardMaterial({
        color: '#f6ecda',
        map: textures.vintagePaper,
        bumpMap: textures.vintagePaper,
        bumpScale: 0.008,
        roughness: 0.89,
        metalness: 0.0,
      }),
      flipPagePrimary: new THREE.MeshStandardMaterial({
        color: '#f6ecda',
        map: flipMap,
        bumpMap: textures.creamPaper,
        bumpScale: 0.006,
        roughness: 0.84,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      flipPageAlt: new THREE.MeshStandardMaterial({
        color: '#f5ebd6',
        map: flipMap,
        bumpMap: textures.creamPaper,
        bumpScale: 0.006,
        roughness: 0.84,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
      restingLeftBase: new THREE.MeshStandardMaterial({
        color: '#f6ecda',
        map: textures.creamPaper,
        bumpMap: textures.creamPaper,
        bumpScale: 0.005,
        roughness: 0.86,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
    };
  }, [flipMap, textures]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  const pageTint = PAPER_TINT_BY_VARIANT[paperVariant] ?? '#f6ecda';

  useEffect(() => {
    materials.pageBlock.color.set(pageTint);
    materials.flipPagePrimary.color.set(pageTint);
    materials.restingLeftBase.color.set(pageTint);
  }, [materials, pageTint]);

  const rootGroupRef = useRef<THREE.Group>(null);
  const coverLeftGroupRef = useRef<THREE.Group>(null);
  const spineMeshRef = useRef<THREE.Mesh>(null);
  const leftPagesBlockRef = useRef<THREE.Mesh>(null);
  const cascadePageRefs = useRef<(THREE.Group | null)[]>([]);
  const restingLeftPageRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ribbonGroupRef = useRef<THREE.Group>(null);
  const softShadowRef = useRef<THREE.Mesh>(null);

  const openingElapsedRef = useRef(0);
  const openingCompletedRef = useRef(false);

  const flipElapsedRef = useRef(0);
  const flipActiveRef = useRef(false);
  const flipDirRef = useRef<1 | -1>(1);
  const lastHandledFlipSignalRef = useRef(flipSignal);
  const coverPeekAngleRef = useRef(0);
  const cornerPeekAngleRef = useRef(0);

  const onOpeningCompleteRef = useRef(onOpeningComplete);
  const onPageFlipCompleteRef = useRef(onPageFlipComplete);

  useEffect(() => {
    onOpeningCompleteRef.current = onOpeningComplete;
    onPageFlipCompleteRef.current = onPageFlipComplete;
  }, [onOpeningComplete, onPageFlipComplete]);

  // Notify parent once Suspense has resolved and all STL geometries & textures are ready
  useEffect(() => {
    onModelReady?.();
  }, [onModelReady]);

  useEffect(() => {
    if (phase !== 'closed') {
      document.body.style.cursor = 'auto';
    }
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'closed') {
      openingElapsedRef.current = 0;
      openingCompletedRef.current = false;
      flipActiveRef.current = false;
      flipElapsedRef.current = 0;
      animationStateRef.current.openProgress = 0;
      animationStateRef.current.cameraZoom = 0;
      animationStateRef.current.flipProgress = 0;
      animationStateRef.current.isFlipping = false;
    } else if (phase === 'opening') {
      openingElapsedRef.current = 0;
      openingCompletedRef.current = false;
    } else if (phase === 'open' || phase === 'inspecting') {
      openingElapsedRef.current = OPENING_DURATION;
      openingCompletedRef.current = true;
      animationStateRef.current.openProgress = 1;
      animationStateRef.current.cameraZoom = 1;
    }
  }, [phase, animationStateRef]);

  useEffect(() => {
    if (flipSignal !== lastHandledFlipSignalRef.current) {
      lastHandledFlipSignalRef.current = flipSignal;
      if (phase === 'open' || phase === 'flipping') {
        flipActiveRef.current = true;
        flipElapsedRef.current = 0;
        flipDirRef.current = flipDirection;
        animationStateRef.current.isFlipping = true;
        animationStateRef.current.flipProgress = 0;
      }
    }
  }, [flipSignal, flipDirection, phase, activePage, animationStateRef]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const shared = animationStateRef.current;

    // 1. Advance opening sequence progress
    let coverT = shared.openProgress;
    let zoomT = shared.cameraZoom;

    if (phase === 'closed') {
      coverT = THREE.MathUtils.damp(shared.openProgress, 0, 7, dt);
      zoomT = THREE.MathUtils.damp(shared.cameraZoom, 0, 7, dt);
      shared.openProgress = coverT;
      shared.cameraZoom = zoomT;
    } else if (phase === 'opening') {
      openingElapsedRef.current = Math.min(
        OPENING_DURATION,
        openingElapsedRef.current + dt
      );
      const raw = openingElapsedRef.current / OPENING_DURATION;
      coverT = easeInOutCubic(Math.min(1, raw / 0.78));
      zoomT = easeInOutCubic(Math.max(0, Math.min(1, (raw - 0.22) / 0.78)));

      shared.openProgress = coverT;
      shared.cameraZoom = zoomT;

      if (raw >= 1 && !openingCompletedRef.current) {
        openingCompletedRef.current = true;
        onOpeningCompleteRef.current?.();
      }
    } else {
      coverT = THREE.MathUtils.damp(shared.openProgress, 1, 9, dt);
      zoomT = THREE.MathUtils.damp(shared.cameraZoom, 1, 9, dt);
      if (coverT > 0.996) coverT = 1;
      if (zoomT > 0.996) zoomT = 1;
      shared.openProgress = coverT;
      shared.cameraZoom = zoomT;
    }

    // 2. Root book positioning: closed drag+float -> pixel-locked [0,0,0] when open/inspecting
    if (rootGroupRef.current) {
      if (
        (phase === 'open' || phase === 'flipping' || phase === 'inspecting') &&
        coverT >= 0.995
      ) {
        rootGroupRef.current.position.set(0, 0, 0);
        rootGroupRef.current.rotation.set(0, 0, 0);
      } else {
        const targetCenterX = THREE.MathUtils.lerp(-1.04, 0, coverT);
        const floatAmp = THREE.MathUtils.lerp(0.06, 0, coverT);
        const floatY = Math.sin(t * 1.25) * floatAmp;

        const pointerX = state.pointer.x;
        const pointerY = state.pointer.y;
        const parallaxFactor = Math.max(0, 1 - coverT);

        const dragRx =
          phase === 'closed' && closedDragTiltRef ? closedDragTiltRef.current.rx : 0;
        const dragRy =
          phase === 'closed' && closedDragTiltRef ? closedDragTiltRef.current.ry : 0;

        const targetRotX =
          THREE.MathUtils.lerp(0.54, 0, coverT) +
          pointerY * -0.08 * parallaxFactor +
          dragRx * parallaxFactor;
        const targetRotY =
          THREE.MathUtils.lerp(-0.34, 0, coverT) +
          pointerX * 0.16 * parallaxFactor +
          dragRy * parallaxFactor;
        const targetRotZ =
          THREE.MathUtils.lerp(0.06, 0, coverT) +
          Math.cos(t * 0.85) * 0.012 * parallaxFactor;

        rootGroupRef.current.position.x = THREE.MathUtils.damp(
          rootGroupRef.current.position.x,
          targetCenterX,
          7,
          dt
        );
        rootGroupRef.current.position.y = THREE.MathUtils.damp(
          rootGroupRef.current.position.y,
          floatY,
          7,
          dt
        );
        rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
          rootGroupRef.current.rotation.x,
          targetRotX,
          7,
          dt
        );
        rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
          rootGroupRef.current.rotation.y,
          targetRotY,
          7,
          dt
        );
        rootGroupRef.current.rotation.z = THREE.MathUtils.damp(
          rootGroupRef.current.rotation.z,
          targetRotZ,
          6,
          dt
        );
      }
    }

    // 3. Soft procedural desk shadow tracks book center & open width
    if (softShadowRef.current) {
      softShadowRef.current.position.x = THREE.MathUtils.lerp(
        1.04,
        0,
        coverT
      );
      softShadowRef.current.scale.x = THREE.MathUtils.lerp(0.6, 1.05, coverT);
      softShadowRef.current.scale.z = THREE.MathUtils.lerp(0.95, 1.04, coverT);
    }

    // 4. Front cover (with subtle invitation hover peek when closed) & spine rotation
    const targetCoverPeek = phase === 'closed' && closedHoverPeek ? 0.115 : 0;
    coverPeekAngleRef.current = THREE.MathUtils.damp(
      coverPeekAngleRef.current,
      targetCoverPeek,
      8,
      dt
    );
    const currentCoverAngle =
      coverT * COVER_OPEN_ANGLE + coverPeekAngleRef.current * (1 - coverT);

    if (coverLeftGroupRef.current) {
      coverLeftGroupRef.current.rotation.z = currentCoverAngle;
    }
    if (spineMeshRef.current) {
      spineMeshRef.current.rotation.z = coverT * SPINE_OPEN_ANGLE;
      spineMeshRef.current.position.y = coverT * -0.18;
    }

    // 5. Symmetric mirrored left pages block rises smoothly as pages fan open
    if (leftPagesBlockRef.current) {
      const showLeftBlock = coverT > 0.45;
      leftPagesBlockRef.current.visible = showLeftBlock;
      if (showLeftBlock) {
        const blockGrow = easeOutQuart(
          Math.min(1, Math.max(0, (coverT - 0.45) / 0.47))
        );
        const scaleY = THREE.MathUtils.lerp(0.08, 0.99, blockGrow);
        leftPagesBlockRef.current.scale.set(1, scaleY, 1);
        leftPagesBlockRef.current.position.y = -0.1705 * (1 - scaleY);
      }
    }

    // 6. Crisp resting top leaves on the left spread (with gentle hover peek for 'prev')
    const showLeftSpread = currentCoverAngle > 0.95;
    const targetCornerPeek =
      phase === 'open' && cornerPeek === 'next'
        ? 0.12
        : phase === 'open' && cornerPeek === 'prev'
          ? -0.12
          : 0;
    cornerPeekAngleRef.current = THREE.MathUtils.damp(
      cornerPeekAngleRef.current,
      targetCornerPeek,
      10,
      dt
    );

    for (let i = 0; i < LEFT_STACK_COUNT; i++) {
      const leaf = restingLeftPageRefs.current[i];
      if (!leaf) continue;
      leaf.visible = showLeftSpread;
      if (showLeftSpread) {
        const layerOffset = i * 0.006;
        const prevLift =
          i === LEFT_STACK_COUNT - 1 && cornerPeekAngleRef.current < -0.001
            ? Math.abs(cornerPeekAngleRef.current)
            : 0;
        leaf.rotation.z =
          Math.min(
            FLIP_END_ANGLE - layerOffset,
            currentCoverAngle - 0.008 - layerOffset
          ) - prevLift;
        leaf.position.y = 0.168 + i * 0.005 + prevLift * 0.12;
      }
    }

    // 7. Dramatic cascading arched flipping pages (opening intro fan OR page-turn transition)
    if (flipActiveRef.current) {
      flipElapsedRef.current = Math.min(
        FLIP_DURATION,
        flipElapsedRef.current + dt
      );
      const rawFlip = flipElapsedRef.current / FLIP_DURATION;
      shared.flipProgress = easeInOutSine(rawFlip);

      for (let i = 0; i < INTRO_CASCADE_COUNT; i++) {
        const pageGroup = cascadePageRefs.current[i];
        if (!pageGroup) continue;

        if (i >= TURN_CASCADE_COUNT) {
          pageGroup.visible = false;
          continue;
        }

        const stagger = i * 0.11;
        const span = 1 - (TURN_CASCADE_COUNT - 1) * 0.11;
        const localT = Math.min(1, Math.max(0, (rawFlip - stagger) / span));
        const eased = easeInOutSine(localT);

        const angle =
          flipDirRef.current === 1
            ? eased * (FLIP_END_ANGLE - i * 0.015)
            : (1 - eased) * (FLIP_END_ANGLE - i * 0.015);

        const arcLift = Math.sin(eased * Math.PI);

        pageGroup.visible = true;
        pageGroup.rotation.z = angle;
        pageGroup.position.y = 0.18 + i * 0.004 + arcLift * (0.055 + i * 0.015);
        pageGroup.scale.y = 1 + arcLift * (0.45 + i * 0.08);
      }

      if (rawFlip >= 1) {
        flipActiveRef.current = false;
        shared.isFlipping = false;
        shared.flipProgress = 0;
        onPageFlipCompleteRef.current?.();
      }
    } else if (phase === 'opening' && coverT > 0.34) {
      const fanSpan = Math.min(1, Math.max(0, (coverT - 0.34) / 0.66));
      for (let i = 0; i < INTRO_CASCADE_COUNT; i++) {
        const pageGroup = cascadePageRefs.current[i];
        if (!pageGroup) continue;

        const stagger = i * 0.095;
        const windowLen = 1 - (INTRO_CASCADE_COUNT - 1) * 0.095;
        const localT = Math.min(1, Math.max(0, (fanSpan - stagger) / windowLen));
        const introFlipT = easeOutQuart(localT);
        const arcLift = Math.sin(introFlipT * Math.PI);

        pageGroup.visible = localT > 0.005;
        pageGroup.rotation.z = introFlipT * (FLIP_END_ANGLE - i * 0.014);
        pageGroup.position.y = 0.178 + i * 0.003 + arcLift * (0.048 + i * 0.012);
        pageGroup.scale.y = 1 + arcLift * (0.34 + i * 0.06);
      }
    } else {
      // Rest top sheet cleanly atop the right page block (with gentle hover lift for 'next')
      const nextLift =
        cornerPeekAngleRef.current > 0.001 ? cornerPeekAngleRef.current : 0;
      for (let i = 0; i < INTRO_CASCADE_COUNT; i++) {
        const pageGroup = cascadePageRefs.current[i];
        if (!pageGroup) continue;
        pageGroup.visible = i === 0 && coverT > 0.35;
        if (i === 0) {
          pageGroup.rotation.z = nextLift;
          pageGroup.position.y = 0.176 + nextLift * 0.12;
          pageGroup.scale.y = 1 + nextLift * 1.4;
        } else {
          pageGroup.rotation.z = 0;
          pageGroup.position.y = 0.176;
          pageGroup.scale.y = 1;
        }
      }
    }

    // 8. Gentle silk ribbon bookmark sway at spine tail
    if (ribbonGroupRef.current) {
      ribbonGroupRef.current.rotation.x = 0.1 + Math.sin(t * 1.55) * 0.04;
      ribbonGroupRef.current.rotation.z = Math.cos(t * 1.15) * 0.032;
    }
  });

  return (
    <group
      ref={rootGroupRef}
      position={[-1.04, 0, 0]}
      onClick={(event) => {
        if (phase === 'closed' && onBookClick) {
          event.stopPropagation();
          onBookClick();
        }
      }}
      onPointerOver={() => {
        if (phase === 'closed') {
          document.body.style.cursor = 'grab';
        }
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Zero-cost procedural soft desk shadow beneath the book */}
      {textures.softShadow && (
        <mesh
          ref={softShadowRef}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[1.04, -0.285, 0.04]}
        >
          <planeGeometry args={[5.4, 4.1]} />
          <meshBasicMaterial
            map={textures.softShadow}
            transparent
            opacity={0.9}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Front Cover (book-cover-left.stl) — hinged at X=0 along Z */}
      <group ref={coverLeftGroupRef} position={[0, 0, 0]}>
        <mesh
          geometry={geometries.coverLeft.leather}
          material={materials.leatherFront}
          castShadow={shadowsEnabled}
          receiveShadow={shadowsEnabled}
        />
        <mesh
          geometry={geometries.coverLeft.brass}
          material={materials.brass}
          castShadow={shadowsEnabled}
          receiveShadow={shadowsEnabled}
        />
        <mesh
          geometry={geometries.coverLeft.innerLinen}
          material={materials.innerLinen}
          receiveShadow={shadowsEnabled}
        />
      </group>

      {/* Back Cover (book-cover-right.stl) — stationary base */}
      <group position={[0, 0, 0]}>
        <mesh
          geometry={geometries.coverRight.leather}
          material={materials.leatherBack}
          castShadow={shadowsEnabled}
          receiveShadow={shadowsEnabled}
        />
        <mesh
          geometry={geometries.coverRight.brass}
          material={materials.brass}
          castShadow={shadowsEnabled}
          receiveShadow={shadowsEnabled}
        />
        <mesh
          geometry={geometries.coverRight.innerLinen}
          material={materials.innerLinen}
          receiveShadow={shadowsEnabled}
        />
      </group>

      {/* Curved Leather Spine with Raised Ribs (book-spine.stl) */}
      <mesh
        ref={spineMeshRef}
        geometry={geometries.spine}
        material={materials.leatherSpine}
        castShadow={shadowsEnabled}
        receiveShadow={shadowsEnabled}
      />

      {/* Right Stepped Deckle-Edge Paper Block (book-pages-block.stl) */}
      <mesh
        geometry={geometries.pagesBlock}
        material={materials.pageBlock}
        castShadow={shadowsEnabled}
        receiveShadow={shadowsEnabled}
      />

      {/* Mirrored Left Stepped Deckle-Edge Paper Block (symmetric open spread) */}
      <mesh
        ref={leftPagesBlockRef}
        geometry={geometries.mirroredPagesBlock}
        material={materials.pageBlock}
        visible={false}
        castShadow={shadowsEnabled}
        receiveShadow={shadowsEnabled}
      />

      {/* Crisp Resting Top Folios on the Left Spread */}
      {Array.from({ length: LEFT_STACK_COUNT }).map((_, idx) => (
        <mesh
          key={`left-stack-${idx}`}
          ref={(el) => {
            restingLeftPageRefs.current[idx] = el;
          }}
          geometry={geometries.flipPage}
          material={
            idx === LEFT_STACK_COUNT - 1
              ? materials.flipPagePrimary
              : materials.restingLeftBase
          }
          position={[0, 0.168 + idx * 0.005, 0]}
          visible={false}
          receiveShadow={shadowsEnabled}
        />
      ))}

      {/* Cascading Animated Flipping Pages (book-flip-page.stl) */}
      {Array.from({ length: INTRO_CASCADE_COUNT }).map((_, idx) => (
        <group
          key={`cascade-page-${idx}`}
          ref={(el) => {
            cascadePageRefs.current[idx] = el;
          }}
          position={[0, 0.176, 0]}
          visible={false}
        >
          <mesh
            geometry={geometries.flipPage}
            material={
              idx % 2 === 0
                ? materials.flipPagePrimary
                : materials.flipPageAlt
            }
            castShadow={shadowsEnabled}
            receiveShadow={shadowsEnabled}
          />
        </group>
      ))}

      {/* Delicate Bordeaux Silk Bookmark Ribbon + Antique Brass Tip */}
      <group ref={ribbonGroupRef} position={[0.04, 0.04, 1.53]}>
        <mesh
          position={[0, -0.02, 0.24]}
          rotation={[-0.08, 0.06, 0]}
          castShadow={shadowsEnabled}
        >
          <boxGeometry args={[0.11, 0.009, 0.56]} />
          <meshStandardMaterial
            color="#7a2436"
            roughness={0.52}
            metalness={0.12}
          />
        </mesh>
        <mesh position={[0.015, -0.04, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.045, 16]} />
          <meshStandardMaterial
            color="#d4aa5a"
            roughness={0.25}
            metalness={0.88}
          />
        </mesh>
      </group>
    </group>
  );
}

export default STLBookModel;
