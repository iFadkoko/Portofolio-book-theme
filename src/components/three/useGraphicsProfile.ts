'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

export type GraphicsPreset = 'auto' | 'high' | 'eco';
export type ResolvedQualityTier = 'high' | 'medium' | 'low';

export interface GraphicsProfile {
  /** User-selected graphics preset persisted in localStorage. */
  preset: GraphicsPreset;
  /** Switch between 'auto', 'high', and 'eco'. */
  setPreset: (next: GraphicsPreset) => void;
  /** Active resolved quality tier after hardware detection & live FPS monitor. */
  tier: ResolvedQualityTier;
  /** Adaptive pixel ratio range passed to R3F <Canvas dpr={...}>. */
  dpr: [number, number];
  /** Whether directional shadow map rendering is enabled. */
  shadowsEnabled: boolean;
  /** Shadow map resolution for directional light. */
  shadowMapSize: 512 | 1024;
  /** Total floating golden dust motes rendered. */
  sparkleCount: number;
  /** WebGL antialiasing hint (used on Canvas creation). */
  antialias: boolean;
  /** Whether user prefers reduced motion. */
  reducedMotion: boolean;
  /** True when the browser tab is hidden — pauses WebGL completely. */
  isTabHidden: boolean;
  /** When true, settled open-book state uses frameloop="demand" to save battery/GPU. */
  idleDemandMode: boolean;
  /** Callback wired to drei <PerformanceMonitor onDecline>. */
  onPerfDecline: () => void;
  /** Callback wired to drei <PerformanceMonitor onIncline>. */
  onPerfIncline: () => void;
}

const STORAGE_KEY = 'portfolio-gfx-preset';

function detectHardwareTier(): {
  tier: ResolvedQualityTier;
  reducedMotion: boolean;
} {
  if (typeof window === 'undefined') {
    return { tier: 'high', reducedMotion: false };
  }

  const reducedMotion = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const deviceMemory =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;

  if (reducedMotion || cores <= 2 || deviceMemory <= 2) {
    return { tier: 'low', reducedMotion: Boolean(reducedMotion) };
  }

  if (isCoarsePointer || cores <= 4 || deviceMemory <= 4) {
    return { tier: 'medium', reducedMotion: Boolean(reducedMotion) };
  }

  return { tier: 'high', reducedMotion: Boolean(reducedMotion) };
}

function readStoredPreset(): GraphicsPreset {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'auto' || raw === 'high' || raw === 'eco') return raw;
  } catch {
    // Ignore storage access errors (private browsing / restricted iframes)
  }
  return 'auto';
}

/**
 * Adaptive Client-Side Graphics Profile
 * ---------------------------------------------------------------------------
 * Runs 100% on the visitor's browser/device to pick the optimal WebGL quality
 * tier (DPR, shadows, sparkles, idle frameloop) for PC, laptop, or phone,
 * pauses rendering completely when the tab is hidden, and lets the visitor
 * override between Auto / High / Eco (saved in localStorage).
 */
export function useGraphicsProfile(): GraphicsProfile {
  const [preset, setPresetState] = useState<GraphicsPreset>('auto');
  const [detectedTier, setDetectedTier] =
    useState<ResolvedQualityTier>('high');
  const [monitorOffset, setMonitorOffset] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(false);

  // Hydrate hardware detection & saved preference on client mount (deferred to RAF for clean SSR hydration)
  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    const onVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };

    const rafId = requestAnimationFrame(() => {
      setPresetState(readStoredPreset());
      const detected = detectHardwareTier();
      setDetectedTier(detected.tier);
      setReducedMotion(detected.reducedMotion);
      setIsTabHidden(document.hidden);
    });

    media?.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      media?.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const setPreset = useCallback((next: GraphicsPreset) => {
    setPresetState(next);
    setMonitorOffset(0);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const onPerfDecline = useCallback(() => {
    setMonitorOffset((prev) => Math.max(-2, prev - 1));
  }, []);

  const onPerfIncline = useCallback(() => {
    setMonitorOffset((prev) => Math.min(0, prev + 1));
  }, []);

  return useMemo(() => {
    const tiers: ResolvedQualityTier[] = ['low', 'medium', 'high'];
    let tier: ResolvedQualityTier;

    if (preset === 'high') {
      tier = 'high';
    } else if (preset === 'eco') {
      tier = 'low';
    } else {
      const baseIdx = tiers.indexOf(detectedTier);
      const adjustedIdx = Math.max(0, Math.min(2, baseIdx + monitorOffset));
      tier = tiers[adjustedIdx];
    }

    const dpr: [number, number] =
      tier === 'high' ? [1, 1.5] : tier === 'medium' ? [1, 1.25] : [0.85, 1];
    const shadowsEnabled = tier !== 'low';
    const shadowMapSize: 512 | 1024 = tier === 'high' ? 1024 : 512;
    const sparkleCount = tier === 'high' ? 42 : tier === 'medium' ? 20 : 8;
    const idleDemandMode = tier !== 'high' || reducedMotion;

    return {
      preset,
      setPreset,
      tier,
      dpr,
      shadowsEnabled,
      shadowMapSize,
      sparkleCount,
      antialias: true,
      reducedMotion,
      isTabHidden,
      idleDemandMode,
      onPerfDecline,
      onPerfIncline,
    };
  }, [
    detectedTier,
    isTabHidden,
    monitorOffset,
    onPerfDecline,
    onPerfIncline,
    preset,
    reducedMotion,
    setPreset,
  ]);
}
