'use client';

import React, {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  PerformanceMonitor,
  Sparkles,
  useProgress,
} from '@react-three/drei';
import * as THREE from 'three';
import {
  BookOpen,
  Rotate3d,
  SkipForward,
  Sparkles as SparklesIcon,
} from 'lucide-react';
import type { PageId, PaperTextureVariant } from '@/types/portfolio';
import {
  STLBookModel,
  type BookAnimationSharedState,
  type BookPhase,
} from './STLBookModel';
import type {
  GraphicsProfile,
  GraphicsPreset,
  ResolvedQualityTier,
} from './useGraphicsProfile';

export type { BookPhase, GraphicsPreset, ResolvedQualityTier };

export interface ScreenRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ProjectedBookBounds {
  leftPage: ScreenRect;
  rightPage: ScreenRect;
  bookOuter: ScreenRect;
  viewportWidth: number;
  viewportHeight: number;
}

export interface BookLoadProgress {
  progress: number;
  item: string;
  loaded: number;
  total: number;
  active: boolean;
}

export interface BookSceneProps {
  /** Active portfolio page (1..6). Changing this animates book-flip-page.stl across the spine. */
  activePage: PageId;
  /** Subtle paper tint variant matching the active chapter. */
  paperVariant?: PaperTextureVariant;
  /** Incrementing number (e.g. from Navbar "Close & Replay") to replay the full 3D opening sequence. */
  replayTrigger?: number;
  /** Gate the auto-open intro timer until orientation & preloader checks pass. */
  canStartIntro?: boolean;
  /** Pause WebGL rendering completely (e.g. after preload completes while on portrait gate). */
  pauseRendering?: boolean;
  /** Enable 360° OrbitControls inspection of the open 3D book. */
  isInspecting?: boolean;
  /** Called when the visitor exits 3D inspection mode. */
  onExitInspect?: () => void;
  /** Subtle 3D leaf hover lift when hovering Next / Prev folio buttons. */
  cornerPeek?: 'next' | 'prev' | null;
  /** Adaptive client-side GPU profile (DPR, shadows, sparkles, idle frameloop). */
  graphicsProfile?: GraphicsProfile;
  /** Live client-side 3D asset preload progress from drei useProgress. */
  onLoadProgress?: (info: BookLoadProgress) => void;
  /** Fired once all STL models & textures are loaded, indexed, and ready to animate. */
  onModelReady?: () => void;
  /** Called once the opening sequence completes (or user skips) and the in-book UI should reveal. */
  onOpeningComplete?: () => void;
  /** Called when a page-turn 3D flip finishes. */
  onPageTurnComplete?: () => void;
  /** Called whenever the projected 2D screen rects of the open 3D book update. */
  onBoundsChange?: (bounds: ProjectedBookBounds) => void;
  /** Called whenever the internal 3D book phase changes. */
  onPhaseChange?: (phase: BookPhase) => void;
  /** Called if WebGL fails to initialize or loses context permanently. */
  onWebGLFallback?: () => void;
  /** Optional editorial book title displayed subtly during the opening sequence. */
  bookTitle?: string;
  /** Optional French editorial subtitle displayed subtly during the opening sequence. */
  bookSubtitle?: string;
  /** Optional additional class names for the fixed scene container. */
  className?: string;
}

const CAMERA_FOV = 36;
const CLOSED_CAM_POS = new THREE.Vector3(0.2, 3.45, 5.15);
const CLOSED_TARGET = new THREE.Vector3(0, 0.04, 0);
const OPEN_TARGET_Y = 0.16;

// Authentic printed-book text area inset cleanly inside the 3D deckle paper margins & spine dip
const LEFT_PAGE_MIN = new THREE.Vector3(-1.91, 0.18, -1.34);
const LEFT_PAGE_MAX = new THREE.Vector3(-0.11, 0.18, 1.34);
const RIGHT_PAGE_MIN = new THREE.Vector3(0.11, 0.18, -1.34);
const RIGHT_PAGE_MAX = new THREE.Vector3(1.91, 0.18, 1.34);
const BOOK_OUTER_MIN = new THREE.Vector3(-2.22, 0.18, -1.56);
const BOOK_OUTER_MAX = new THREE.Vector3(2.22, 0.18, 1.56);

function isCompactLandscapeSize(width: number, height: number): boolean {
  return width >= height && height <= 540;
}

/** Shifts open book gently lower on screen so top bookmark tabs never crowd the edge. */
function getOpenTargetZ(width: number, height: number): number {
  return isCompactLandscapeSize(width, height) ? -0.05 : -0.1;
}

function computeOpenCameraY(width: number, height: number): number {
  const safeHeight = Math.max(1, height);
  const aspect = Math.max(0.4, width / safeHeight);
  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));

  if (isCompactLandscapeSize(width, height)) {
    // Smartphone landscape: give slightly larger crisp pages while keeping full 3D book & tabs framed
    const fitWidth = 4.54;
    const fitHeight = 3.44;
    const dist = Math.max(
      fitHeight / (2 * tanHalfFov),
      fitWidth / (2 * tanHalfFov * aspect)
    );
    return OPEN_TARGET_Y + dist;
  }

  if (width >= 768) {
    const fitWidth = 4.78;
    const fitHeight = 3.92;
    const dist = Math.max(
      fitHeight / (2 * tanHalfFov),
      fitWidth / (2 * tanHalfFov * aspect)
    );
    return OPEN_TARGET_Y + dist;
  }

  const fitWidth = 2.6;
  const fitHeight = 3.25;
  const dist = Math.min(
    5.2,
    Math.max(
      fitHeight / (2 * tanHalfFov),
      fitWidth / (2 * tanHalfFov * aspect)
    )
  );
  return OPEN_TARGET_Y + dist;
}

function projectBoxToScreenRect(
  cam: THREE.PerspectiveCamera,
  minCorner: THREE.Vector3,
  maxCorner: THREE.Vector3,
  viewportWidth: number,
  viewportHeight: number
): ScreenRect {
  const pMin = minCorner.clone().project(cam);
  const pMax = maxCorner.clone().project(cam);

  const x1 = (pMin.x * 0.5 + 0.5) * viewportWidth;
  const x2 = (pMax.x * 0.5 + 0.5) * viewportWidth;
  const y1 = (-pMin.y * 0.5 + 0.5) * viewportHeight;
  const y2 = (-pMax.y * 0.5 + 0.5) * viewportHeight;

  const left = Math.min(x1, x2);
  const top = Math.min(y1, y2);
  const right = Math.max(x1, x2);
  const bottom = Math.max(y1, y2);

  return {
    left: Math.round(left * 10) / 10,
    top: Math.round(top * 10) / 10,
    width: Math.round((right - left) * 10) / 10,
    height: Math.round((bottom - top) * 10) / 10,
  };
}

interface CameraRigProps {
  phase: BookPhase;
  animationStateRef: React.MutableRefObject<BookAnimationSharedState>;
}

function CameraRig({ phase, animationStateRef }: CameraRigProps) {
  const { camera, size } = useThree();
  const desiredPosRef = useRef(new THREE.Vector3().copy(CLOSED_CAM_POS));
  const desiredTargetRef = useRef(new THREE.Vector3().copy(CLOSED_TARGET));
  const openPosRef = useRef(new THREE.Vector3(0, 5.8, -0.06));
  const flipPosRef = useRef(new THREE.Vector3(0, 6.65, 0.38));
  const openTargetRef = useRef(new THREE.Vector3(0, OPEN_TARGET_Y, -0.1));
  const lookAtRef = useRef(new THREE.Vector3().copy(CLOSED_TARGET));

  useFrame((_, delta) => {
    // Pause camera damping while visitor orbits freely in Inspect 3D mode
    if (phase === 'inspecting') return;

    const dt = Math.min(delta, 0.05);
    const zoom = animationStateRef.current.cameraZoom;
    const openCamY = computeOpenCameraY(size.width, size.height);
    const openTargetZ = getOpenTargetZ(size.width, size.height);

    openTargetRef.current.set(0, OPEN_TARGET_Y, openTargetZ);
    openPosRef.current.set(0, openCamY, openTargetZ + 0.04);
    flipPosRef.current.set(0, openCamY + 0.85, openTargetZ + 0.48);

    if (phase === 'flipping') {
      desiredPosRef.current.copy(flipPosRef.current);
      lookAtRef.current.lerp(openTargetRef.current, 1 - Math.exp(-6.5 * dt));
    } else if (phase === 'open' && zoom >= 0.995) {
      desiredPosRef.current.copy(openPosRef.current);
      lookAtRef.current.lerp(openTargetRef.current, 1 - Math.exp(-9 * dt));
    } else {
      desiredPosRef.current.lerpVectors(
        CLOSED_CAM_POS,
        openPosRef.current,
        zoom
      );
      desiredTargetRef.current.lerpVectors(
        CLOSED_TARGET,
        openTargetRef.current,
        zoom
      );
      lookAtRef.current.lerp(desiredTargetRef.current, 1 - Math.exp(-6 * dt));
    }

    const damping = phase === 'open' ? 7.5 : 5.2;
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      desiredPosRef.current.x,
      damping,
      dt
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      desiredPosRef.current.y,
      damping,
      dt
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      desiredPosRef.current.z,
      damping,
      dt
    );
    camera.lookAt(lookAtRef.current);
  });

  return null;
}

interface ShadowMapControllerProps {
  phase: BookPhase;
  shadowsEnabled: boolean;
  cornerPeek: 'next' | 'prev' | null;
  closedHoverPeek: boolean;
}

/**
 * Disables automatic per-frame shadow map re-renders and bakes shadows
 * only when book geometry is moving (opening/flipping/peeking/closed/inspecting).
 * Drops idle reading shadow passes to 0/sec for massive GPU savings.
 */
function ShadowMapController({
  phase,
  shadowsEnabled,
  cornerPeek,
  closedHoverPeek,
}: ShadowMapControllerProps) {
  const { gl, invalidate } = useThree();
  const settleFramesRef = useRef(4);

  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.enabled = shadowsEnabled;
    if (shadowsEnabled) {
      gl.shadowMap.needsUpdate = true;
      settleFramesRef.current = 4;
    }
    invalidate();
  }, [gl, shadowsEnabled, phase, cornerPeek, closedHoverPeek, invalidate]);

  useFrame(() => {
    if (!shadowsEnabled) return;
    if (
      phase !== 'open' ||
      cornerPeek !== null ||
      closedHoverPeek
    ) {
      gl.shadowMap.needsUpdate = true;
      settleFramesRef.current = 3;
    } else if (settleFramesRef.current > 0) {
      gl.shadowMap.needsUpdate = true;
      settleFramesRef.current -= 1;
    }
  });

  return null;
}

interface BookSpreadProjectorProps {
  onBoundsChange?: (bounds: ProjectedBookBounds) => void;
}

function BookSpreadProjector({ onBoundsChange }: BookSpreadProjectorProps) {
  const { size, invalidate } = useThree();

  useEffect(() => {
    invalidate();
    if (!onBoundsChange || size.width <= 0 || size.height <= 0) return;

    const aspect = size.width / size.height;
    const openCamY = computeOpenCameraY(size.width, size.height);
    const openTargetZ = getOpenTargetZ(size.width, size.height);
    const openTarget = new THREE.Vector3(0, OPEN_TARGET_Y, openTargetZ);
    const virtualCam = new THREE.PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 45);
    virtualCam.position.set(0, openCamY, openTargetZ + 0.04);
    virtualCam.lookAt(openTarget);
    virtualCam.updateMatrixWorld(true);
    virtualCam.updateProjectionMatrix();

    onBoundsChange({
      leftPage: projectBoxToScreenRect(
        virtualCam,
        LEFT_PAGE_MIN,
        LEFT_PAGE_MAX,
        size.width,
        size.height
      ),
      rightPage: projectBoxToScreenRect(
        virtualCam,
        RIGHT_PAGE_MIN,
        RIGHT_PAGE_MAX,
        size.width,
        size.height
      ),
      bookOuter: projectBoxToScreenRect(
        virtualCam,
        BOOK_OUTER_MIN,
        BOOK_OUTER_MAX,
        size.width,
        size.height
      ),
      viewportWidth: size.width,
      viewportHeight: size.height,
    });
  }, [size.width, size.height, onBoundsChange, invalidate]);

  return null;
}

function DemandInvalidator({ trigger }: { trigger: unknown }) {
  const { invalidate } = useThree();
  useEffect(() => {
    invalidate();
  }, [trigger, invalidate]);
  return null;
}

/**
 * Subscribes imperatively to drei's useProgress Zustand store and defers
 * updates into requestAnimationFrame so Three.js LoadingManager.onStart
 * never triggers setState-in-render while STLBookModel runs useTexture().
 */
function ProgressBridge({
  onLoadProgress,
}: {
  onLoadProgress?: (info: BookLoadProgress) => void;
}) {
  useEffect(() => {
    if (!onLoadProgress) return;
    let rafId: number | null = null;
    let lastKey = '';

    const emit = (state: ReturnType<typeof useProgress.getState>) => {
      const rounded = Math.round(state.progress);
      const key = `${rounded}|${state.item}|${state.loaded}|${state.total}|${state.active}`;
      if (key === lastKey) return;
      lastKey = key;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        onLoadProgress({
          progress: rounded,
          item: state.item,
          loaded: state.loaded,
          total: state.total,
          active: state.active,
        });
      });
    };

    emit(useProgress.getState());
    const unsubscribe = useProgress.subscribe(emit);

    return () => {
      unsubscribe();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [onLoadProgress]);

  return null;
}

function EditorialCandleLighting({
  shadowsEnabled,
  shadowMapSize,
}: {
  shadowsEnabled: boolean;
  shadowMapSize: 512 | 1024;
}) {
  const candleLightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (candleLightRef.current) {
      const flicker =
        Math.sin(t * 3.8) * 0.12 +
        Math.sin(t * 6.7 + 1.2) * 0.06 +
        Math.cos(t * 11.3) * 0.025;
      candleLightRef.current.intensity = 3.2 + flicker;
    }
  });

  return (
    <>
      <ambientLight color="#fff4e2" intensity={0.86} />
      <hemisphereLight args={['#fff8ea', '#352016', 0.84]} />

      <directionalLight
        position={[3.4, 6.2, 2.8]}
        intensity={1.95}
        color="#ffe8c8"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={shadowMapSize}
        shadow-mapSize-height={shadowMapSize}
        shadow-bias={-0.0005}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />

      {/* Soft overhead desk reading lamp fill so both open pages are evenly, warmly readable */}
      <pointLight
        ref={candleLightRef}
        position={[-2.2, 3.2, 1.6]}
        color="#ffbe78"
        intensity={2.6}
        distance={13}
        decay={1.5}
      />

      <directionalLight
        position={[-3.2, 3.6, -2.8]}
        intensity={0.95}
        color="#f5dcba"
      />
    </>
  );
}

function BookLoadingPlaceholder() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.9) * 0.25;
      meshRef.current.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.06;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[0.45, -0.25, 0]}>
      <boxGeometry args={[2.1, 0.36, 2.95]} />
      <meshStandardMaterial color="#4e1d29" roughness={0.7} metalness={0.1} />
    </mesh>
  );
}

interface ErrorBoundaryProps {
  onFallbackSkip: () => void;
  onError?: () => void;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center text-[#f5efe4]">
          <p className="font-serif text-sm uppercase tracking-[0.28em] text-[#d4aa5a]">
            Édition Atelier
          </p>
          <p className="max-w-md font-serif text-lg text-[#eadec9]/90">
            3D WebGL preview is unavailable in this browser session.
          </p>
          <button
            type="button"
            onClick={this.props.onFallbackSkip}
            className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#c9a252]/60 bg-[#4e1d29]/80 px-5 py-2.5 text-sm font-medium tracking-wide text-[#faf6ee] transition hover:bg-[#6b2737]"
          >
            <BookOpen className="h-4 w-4 text-[#d4aa5a]" />
            Enter Portfolio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export function BookScene({
  activePage,
  paperVariant = 'cream',
  replayTrigger = 0,
  canStartIntro = true,
  pauseRendering = false,
  isInspecting = false,
  onExitInspect,
  cornerPeek = null,
  graphicsProfile,
  onLoadProgress,
  onModelReady,
  onOpeningComplete,
  onPageTurnComplete,
  onBoundsChange,
  onPhaseChange,
  onWebGLFallback,
  bookTitle = 'Atelier Portfolio',
  bookSubtitle = 'Édition Littéraire · Volume I',
  className = '',
}: BookSceneProps) {
  const [phase, setPhase] = useState<BookPhase>('closed');
  const [flipSignal, setFlipSignal] = useState(0);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [closedHoverPeek, setClosedHoverPeek] = useState(false);
  const [settledOpenKey, setSettledOpenKey] = useState<string>('');

  const effectivePhase: BookPhase =
    isInspecting && phase === 'open' ? 'inspecting' : phase;
  const openKey =
    effectivePhase === 'open' ? `open-${activePage}-${replayTrigger}` : '';
  const settledForDemand = Boolean(openKey) && settledOpenKey === openKey;

  const prevPageRef = useRef<PageId>(activePage);
  const prevReplayRef = useRef<number>(replayTrigger);
  const autoOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Drag-to-inspect state for the closed 3D book
  const closedDragTiltRef = useRef({ rx: 0, ry: 0 });
  const dragPointerRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    moved: number;
  }>({ active: false, startX: 0, startY: 0, lastX: 0, lastY: 0, moved: 0 });

  const animationStateRef = useRef<BookAnimationSharedState>({
    openProgress: 0,
    cameraZoom: 0,
    flipProgress: 0,
    isFlipping: false,
  });

  const dpr: [number, number] = graphicsProfile?.dpr ?? [1, 1.5];
  const shadowsEnabled = graphicsProfile?.shadowsEnabled ?? true;
  const shadowMapSize: 512 | 1024 = graphicsProfile?.shadowMapSize ?? 1024;
  const sparkleCount = graphicsProfile?.sparkleCount ?? 40;
  const isTabHidden = graphicsProfile?.isTabHidden ?? false;
  const idleDemandMode = graphicsProfile?.idleDemandMode ?? false;

  const clearAutoOpenTimer = useCallback(() => {
    if (autoOpenTimerRef.current) {
      clearTimeout(autoOpenTimerRef.current);
      autoOpenTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAutoOpenTimer();
    };
  }, [clearAutoOpenTimer]);

  useEffect(() => {
    onPhaseChange?.(effectivePhase);
  }, [effectivePhase, onPhaseChange]);

  // Allow camera to finish damping for ~2s after entering 'open' before switching Eco/Medium to 'demand'
  useEffect(() => {
    if (!openKey) return;
    const timer = setTimeout(() => {
      setSettledOpenKey(openKey);
    }, 2200);
    return () => clearTimeout(timer);
  }, [openKey]);

  // Handle "Close & Replay" trigger from Navbar
  useEffect(() => {
    if (replayTrigger !== prevReplayRef.current) {
      prevReplayRef.current = replayTrigger;
      clearAutoOpenTimer();
      closedDragTiltRef.current.rx = 0;
      closedDragTiltRef.current.ry = 0;
      setPhase('closed');
    }
  }, [replayTrigger, clearAutoOpenTimer]);

  // Auto-open book only after orientation check & client-side 3D preloader finish
  useEffect(() => {
    if (phase !== 'closed' || !canStartIntro) return;
    autoOpenTimerRef.current = setTimeout(() => {
      if (!dragPointerRef.current.active) {
        setPhase('opening');
      }
    }, 1900);

    return clearAutoOpenTimer;
  }, [phase, canStartIntro, clearAutoOpenTimer]);

  // Trigger real 3D page-turn animation whenever activePage changes after opening
  useEffect(() => {
    if (activePage === prevPageRef.current) return;

    const direction: 1 | -1 = activePage > prevPageRef.current ? 1 : -1;
    prevPageRef.current = activePage;

    if (phase === 'closed' || phase === 'opening') return;

    setFlipDirection(direction);
    setPhase('flipping');
    setFlipSignal((prev) => prev + 1);
  }, [activePage, phase]);

  const handleTriggerOpen = useCallback(() => {
    if (phase === 'closed' && dragPointerRef.current.moved < 8) {
      clearAutoOpenTimer();
      setClosedHoverPeek(false);
      setPhase('opening');
    }
  }, [phase, clearAutoOpenTimer]);

  const handleFinishIntro = useCallback(() => {
    clearAutoOpenTimer();
    setClosedHoverPeek(false);
    setPhase('open');
    onOpeningComplete?.();
  }, [clearAutoOpenTimer, onOpeningComplete]);

  const handlePageFlipComplete = useCallback(() => {
    setPhase('open');
    onPageTurnComplete?.();
  }, [onPageTurnComplete]);

  const handleWebGLError = useCallback(() => {
    onWebGLFallback?.();
    handleFinishIntro();
  }, [onWebGLFallback, handleFinishIntro]);

  // Lightweight drag-to-inspect pointer handlers on the closed 3D book stage
  const handleStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (phase !== 'closed') return;
      clearAutoOpenTimer();
      dragPointerRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        moved: 0,
      };
    },
    [phase, clearAutoOpenTimer]
  );

  const handleStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (phase !== 'closed' || !dragPointerRef.current.active) return;
      const dx = e.clientX - dragPointerRef.current.lastX;
      const dy = e.clientY - dragPointerRef.current.lastY;
      dragPointerRef.current.lastX = e.clientX;
      dragPointerRef.current.lastY = e.clientY;
      dragPointerRef.current.moved += Math.hypot(dx, dy);

      closedDragTiltRef.current.ry = THREE.MathUtils.clamp(
        closedDragTiltRef.current.ry + dx * 0.006,
        -0.44,
        0.44
      );
      closedDragTiltRef.current.rx = THREE.MathUtils.clamp(
        closedDragTiltRef.current.rx + dy * 0.005,
        -0.28,
        0.28
      );
    },
    [phase]
  );

  const handleStagePointerUp = useCallback(() => {
    if (!dragPointerRef.current.active) return;
    dragPointerRef.current.active = false;
    // Gently relax closed-book tilt back toward resting showcase angle
    closedDragTiltRef.current.rx = 0;
    closedDragTiltRef.current.ry = 0;
  }, []);

  const isIntroMode = effectivePhase === 'closed' || effectivePhase === 'opening';
  const isOrbitMode = effectivePhase === 'inspecting';
  const interactiveStage = isIntroMode || isOrbitMode;

  const effectiveFrameloop: 'always' | 'demand' | 'never' =
    isTabHidden || pauseRendering
      ? 'never'
      : effectivePhase === 'open' && settledForDemand && idleDemandMode && !cornerPeek
        ? 'demand'
        : 'always';

  const primarySparkles = Math.max(4, Math.round(sparkleCount * 0.68));
  const secondarySparkles = Math.max(0, sparkleCount - primarySparkles);

  return (
    <div
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={handleStagePointerUp}
      onPointerCancel={handleStagePointerUp}
      onPointerLeave={handleStagePointerUp}
      className={`fixed inset-0 z-10 ${
        interactiveStage ? 'pointer-events-auto' : 'pointer-events-none'
      } ${className}`}
    >
      {/* Warm candlelit espresso atelier desk backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(54,32,22,0.92)_0%,_rgba(24,15,11,0.98)_65%,_rgba(14,9,6,1)_100%)]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,_rgba(212,170,90,0.08)_0%,_transparent_52%,_rgba(10,6,4,0.45)_100%)]"
      />

      {/* Persistent Full-Viewport React Three Fiber Canvas */}
      <div className="relative h-full w-full">
        <CanvasErrorBoundary
          onFallbackSkip={handleFinishIntro}
          onError={handleWebGLError}
        >
          <Canvas
            shadows={shadowsEnabled}
            dpr={dpr}
            frameloop={effectiveFrameloop}
            camera={{
              position: [0.2, 3.45, 5.15],
              fov: CAMERA_FOV,
              near: 0.1,
              far: 45,
            }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                handleWebGLError();
              };
              const onRestored = () => {
                gl.shadowMap.needsUpdate = true;
              };
              canvas.addEventListener('webglcontextlost', onLost, false);
              canvas.addEventListener('webglcontextrestored', onRestored, false);
            }}
          >
            {graphicsProfile && (
              <PerformanceMonitor
                onDecline={graphicsProfile.onPerfDecline}
                onIncline={graphicsProfile.onPerfIncline}
              />
            )}

            <EditorialCandleLighting
              shadowsEnabled={shadowsEnabled}
              shadowMapSize={shadowMapSize}
            />
            <CameraRig phase={effectivePhase} animationStateRef={animationStateRef} />
            <ShadowMapController
              phase={effectivePhase}
              shadowsEnabled={shadowsEnabled}
              cornerPeek={cornerPeek}
              closedHoverPeek={closedHoverPeek}
            />
            <BookSpreadProjector onBoundsChange={onBoundsChange} />
            <ProgressBridge onLoadProgress={onLoadProgress} />
            <DemandInvalidator trigger={`${activePage}-${paperVariant}-${cornerPeek ?? ''}-${effectivePhase}`} />

            {isOrbitMode && (
              <OrbitControls
                enableDamping
                dampingFactor={0.07}
                enablePan={false}
                minDistance={2.8}
                maxDistance={9.5}
                maxPolarAngle={Math.PI * 0.46}
                target={[0, 0.14, 0]}
              />
            )}

            <Sparkles
              count={primarySparkles}
              scale={[7.5, 4.5, 5.5]}
              size={2.0}
              speed={0.2}
              opacity={isIntroMode ? 0.48 : 0.28}
              color="#e6c17a"
            />
            {secondarySparkles > 0 && (
              <Sparkles
                count={secondarySparkles}
                scale={[5.5, 3.2, 4]}
                size={1.25}
                speed={0.14}
                opacity={isIntroMode ? 0.32 : 0.18}
                color="#fff5e0"
              />
            )}

            <Suspense fallback={<BookLoadingPlaceholder />}>
              <STLBookModel
                phase={effectivePhase}
                activePage={activePage}
                paperVariant={paperVariant}
                flipSignal={flipSignal}
                flipDirection={flipDirection}
                animationStateRef={animationStateRef}
                cornerPeek={cornerPeek}
                closedHoverPeek={closedHoverPeek}
                closedDragTiltRef={closedDragTiltRef}
                shadowsEnabled={shadowsEnabled}
                onModelReady={onModelReady}
                onBookClick={handleTriggerOpen}
                onOpeningComplete={handleFinishIntro}
                onPageFlipComplete={handlePageFlipComplete}
              />
            </Suspense>
          </Canvas>
        </CanvasErrorBoundary>
      </div>

      {/* Editorial Intro Header & Open Book / Skip Controls (only while closed/opening) */}
      {isIntroMode && (
        <>
          <div className="pointer-events-none fixed inset-x-0 top-8 z-30 flex flex-col items-center px-6 text-center md:top-11">
            <span className="inline-flex items-center gap-2 font-serif text-xs uppercase tracking-[0.34em] text-[#d4aa5a]/90">
              <SparklesIcon className="h-3.5 w-3.5" />
              {bookSubtitle}
            </span>
            <h2 className="mt-2 font-display text-2xl tracking-wide text-[#faf6ee] drop-shadow-sm md:text-4xl">
              {bookTitle}
            </h2>
          </div>

          <div className="fixed inset-x-0 bottom-8 z-30 flex flex-col items-center gap-3 px-6 md:bottom-11">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {phase === 'closed' && (
                <button
                  type="button"
                  onMouseEnter={() => setClosedHoverPeek(true)}
                  onMouseLeave={() => setClosedHoverPeek(false)}
                  onClick={handleTriggerOpen}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#d4aa5a]/70 bg-[#521e2b]/85 px-6 py-2.5 font-serif text-sm uppercase tracking-[0.14em] text-[#faf6ee] shadow-lg shadow-black/40 backdrop-blur-sm transition duration-300 hover:border-[#e6c47e] hover:bg-[#6b2737]"
                >
                  <BookOpen className="h-4 w-4 text-[#e2be74] transition-transform duration-300 group-hover:scale-110" />
                  Open Book
                </button>
              )}

              <button
                type="button"
                onClick={handleFinishIntro}
                className="inline-flex items-center gap-2 rounded-full border border-[#eadec9]/25 bg-[#1d140e]/65 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#eadec9]/85 backdrop-blur-sm transition duration-200 hover:border-[#d4aa5a]/60 hover:bg-[#2c1e15]/85 hover:text-[#faf6ee]"
              >
                <SkipForward className="h-3.5 w-3.5 text-[#d4aa5a]" />
                {phase === 'closed' ? 'Skip Intro' : 'Skip'}
              </button>
            </div>

            <p className="pointer-events-none font-serif text-xs italic tracking-wider text-[#eadec9]/65">
              {phase === 'closed'
                ? 'Drag to inspect in 3D · Click the tome to open'
                : 'Opening the atelier folio…'}
            </p>
          </div>
        </>
      )}

      {/* 360° Inspect Mode Exit Bar */}
      {isOrbitMode && (
        <div className="fixed inset-x-0 bottom-7 z-30 flex flex-col items-center gap-2.5 px-6">
          <button
            type="button"
            onClick={onExitInspect}
            className="inline-flex items-center gap-2 rounded-full border border-[#d4aa5a]/75 bg-[#4e1d29]/90 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#faf6ee] shadow-lg shadow-black/50 backdrop-blur-md transition hover:bg-[#6b2737]"
          >
            <Rotate3d className="h-4 w-4 text-[#e2be74]" />
            Back to Reading (Esc)
          </button>
          <p className="pointer-events-none font-serif text-xs italic tracking-wider text-[#eadec9]/70">
            Drag to orbit 360° · Scroll or pinch to zoom
          </p>
        </div>
      )}
    </div>
  );
}

export default BookScene;
