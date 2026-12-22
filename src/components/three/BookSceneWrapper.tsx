'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type {
  BookLoadProgress,
  BookSceneProps,
  BookPhase,
  GraphicsPreset,
  ProjectedBookBounds,
  ResolvedQualityTier,
  ScreenRect,
} from './BookScene';

export type {
  BookLoadProgress,
  BookSceneProps,
  BookPhase,
  GraphicsPreset,
  ProjectedBookBounds,
  ResolvedQualityTier,
  ScreenRect,
};

const DynamicBookScene = dynamic(() => import('./BookScene'), {
  ssr: false,
  loading: () => null,
});

/**
 * SSR-safe wrapper for the Three.js / React Three Fiber 3D Book scene.
 * Uses `next/dynamic(..., { ssr: false })` so Next.js `output: 'export'`
 * static builds never execute WebGL/Three.js code on the server.
 */
export function BookSceneWrapper(props: BookSceneProps) {
  return <DynamicBookScene {...props} />;
}

export default BookSceneWrapper;
