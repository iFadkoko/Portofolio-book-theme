'use client';

import { useCallback, useEffect, useState } from 'react';

export interface ViewportOrientationState {
  viewportWidth: number;
  viewportHeight: number;
  /** False during SSR / very first render before mount check completes. */
  hasCheckedOrientation: boolean;
  isLandscape: boolean;
  isCoarsePointer: boolean;
  /** True when a smartphone / narrow touch viewport is held in portrait mode. */
  isPortraitBlocked: boolean;
  /** True on short-height landscape phones (e.g. 667x375, 844x390, 915x412). */
  isCompactLandscape: boolean;
  /** Best-effort Fullscreen + screen.orientation.lock('landscape'). */
  requestLandscapeLock: () => Promise<'locked' | 'unsupported'>;
}

/**
 * Tracks viewport orientation in real time across desktop, tablets, and phones.
 * Uses resize, orientationchange, and Screen Orientation API events so rotating
 * the device immediately updates the portrait gate and compact landscape UI.
 */
export function useViewportOrientation(): ViewportOrientationState {
  const [state, setState] = useState({
    viewportWidth: 1280,
    viewportHeight: 720,
    hasCheckedOrientation: false,
    isCoarsePointer: false,
  });

  useEffect(() => {
    const readViewport = () => {
      const width = window.visualViewport?.width ?? window.innerWidth;
      const height = window.visualViewport?.height ?? window.innerHeight;
      const isCoarsePointer =
        window.matchMedia?.('(pointer: coarse)').matches ?? false;

      setState({
        viewportWidth: Math.round(width),
        viewportHeight: Math.round(height),
        hasCheckedOrientation: true,
        isCoarsePointer,
      });
    };

    readViewport();

    window.addEventListener('resize', readViewport, { passive: true });
    window.addEventListener('orientationchange', readViewport, { passive: true });
    window.visualViewport?.addEventListener('resize', readViewport);
    const orientationObj = window.screen?.orientation;
    orientationObj?.addEventListener?.('change', readViewport);

    return () => {
      window.removeEventListener('resize', readViewport);
      window.removeEventListener('orientationchange', readViewport);
      window.visualViewport?.removeEventListener('resize', readViewport);
      orientationObj?.removeEventListener?.('change', readViewport);
    };
  }, []);

  const requestLandscapeLock = useCallback(async (): Promise<
    'locked' | 'unsupported'
  > => {
    try {
      const docEl = document.documentElement;
      if (!document.fullscreenElement && docEl.requestFullscreen) {
        await docEl.requestFullscreen();
      }
      const orientationApi = window.screen?.orientation as
        | (ScreenOrientation & { lock?: (mode: string) => Promise<void> })
        | undefined;
      if (orientationApi?.lock) {
        await orientationApi.lock('landscape');
        return 'locked';
      }
      return 'unsupported';
    } catch {
      return 'unsupported';
    }
  }, []);

  const isLandscape = state.viewportWidth >= state.viewportHeight;
  const isPortraitBlocked =
    state.hasCheckedOrientation &&
    state.viewportHeight > state.viewportWidth &&
    (state.isCoarsePointer || state.viewportWidth < 768);
  const isCompactLandscape =
    state.hasCheckedOrientation &&
    state.viewportWidth >= state.viewportHeight &&
    state.viewportHeight <= 540;

  return {
    viewportWidth: state.viewportWidth,
    viewportHeight: state.viewportHeight,
    hasCheckedOrientation: state.hasCheckedOrientation,
    isLandscape,
    isCoarsePointer: state.isCoarsePointer,
    isPortraitBlocked,
    isCompactLandscape,
    requestLandscapeLock,
  };
}
