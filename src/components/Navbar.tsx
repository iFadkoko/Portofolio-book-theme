'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  Menu,
  Minimize2,
  Rotate3d,
  RotateCcw,
  X,
} from 'lucide-react';
import type { BookPageMeta, PageId } from '@/types/portfolio';
import type { ScreenRect } from '@/components/three/BookSceneWrapper';

export interface NavbarProps {
  pages: BookPageMeta[];
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  onReplayOpening: () => void;
  onToggleInspect?: () => void;
  /** Projected screen rectangle of the open 3D book outer cover. */
  bookOuterRect?: ScreenRect | null;
  /** True on short-height landscape phones (<= 540px tall). */
  isCompactLandscape?: boolean;
  visible: boolean;
  isFlipping?: boolean;
  isWebGLFallback?: boolean;
}

/**
 * Minimalist Book-Integrated Navigation
 * ---------------------------------------------------------------------------
 * - Six quiet physical index/bookmark tabs tucked cleanly along the top edge
 *   of the open 3D book (`I. Prelude` .. `VI. Contact`).
 * - Just two discreet desk icon buttons (`Inspect 3D` and `Replay`) fading
 *   softly into the dark wood backdrop until hovered.
 */
export function Navbar({
  pages,
  activePage,
  onSelectPage,
  onReplayOpening,
  onToggleInspect,
  bookOuterRect,
  isCompactLandscape = false,
  visible,
  isFlipping = false,
  isWebGLFallback = false,
}: NavbarProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const currentChapter = pages.find((p) => p.id === activePage) ?? pages[0];

  useEffect(() => {
    const syncFullscreen = () => {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
      };
      setIsFullscreen(
        Boolean(document.fullscreenElement || doc.webkitFullscreenElement)
      );
    };

    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
        webkitExitFullscreen?: () => Promise<void> | void;
      };
      const el = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
      };

      if (document.fullscreenElement || doc.webkitFullscreenElement) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by browser policy
    }
  }, []);

  const handleNavigate = (pageId: PageId) => {
    if (isFlipping) return;
    onSelectPage(pageId);
    setMobileDrawerOpen(false);
  };

  // Scale the 6 physical top bookmark tabs smoothly (kept >= 0.76 so mobile labels stay crisp & tappable)
  const tabScale = bookOuterRect
    ? Math.min(1.04, Math.max(0.76, bookOuterRect.width / 760))
    : 1;
  const tabBarHeight = Math.round(33 * tabScale);
  const tabsCenterX = bookOuterRect
    ? bookOuterRect.left + bookOuterRect.width / 2
    : undefined;
  const tabsTop = bookOuterRect
    ? Math.max(3, bookOuterRect.top - tabBarHeight + 1)
    : 42;
  const deskIconSize = isCompactLandscape ? 'h-7 w-7' : 'h-8 w-8';
  const deskIconGlyph = isCompactLandscape ? 'h-3 w-3' : 'h-3.5 w-3.5';

  return (
    <>
      {/* ====================================================================
       * Discreet Floating Desk Icons (Inspect 3D, Replay & Fullscreen below)
       * ================================================================== */}
      <div
        aria-hidden={!visible}
        className={`fixed z-30 flex flex-col items-center gap-2 transition-opacity duration-300 ${
          isCompactLandscape
            ? 'right-2 top-1/2 -translate-y-1/2'
            : 'right-4 top-3 hidden md:flex'
        } ${
          visible
            ? 'pointer-events-auto opacity-80 hover:opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        {!isWebGLFallback && onToggleInspect && (
          <button
            type="button"
            disabled={isFlipping}
            onClick={onToggleInspect}
            title="Inspect 3D book (360°)"
            aria-label="Inspect 3D book"
            className={`flex ${deskIconSize} items-center justify-center rounded-full border border-[#d4aa5a]/35 bg-[#1a110c]/75 text-[#e6c989] shadow-md backdrop-blur-sm transition hover:border-[#d4aa5a]/80 hover:bg-[#4e1d29]/85 hover:text-[#faf6ee] disabled:opacity-40`}
          >
            <Rotate3d className={deskIconGlyph} />
          </button>
        )}

        <button
          type="button"
          onClick={onReplayOpening}
          title="Close & replay book opening"
          aria-label="Close and replay book opening"
          className={`flex ${deskIconSize} items-center justify-center rounded-full border border-[#d4aa5a]/35 bg-[#1a110c]/75 text-[#e6c989] shadow-md backdrop-blur-sm transition hover:border-[#d4aa5a]/80 hover:bg-[#4e1d29]/85 hover:text-[#faf6ee]`}
        >
          <RotateCcw className={deskIconGlyph} />
        </button>

        <button
          type="button"
          onClick={handleToggleFullscreen}
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className={`flex ${deskIconSize} items-center justify-center rounded-full border border-[#d4aa5a]/35 bg-[#1a110c]/75 text-[#e6c989] shadow-md backdrop-blur-sm transition hover:border-[#d4aa5a]/80 hover:bg-[#4e1d29]/85 hover:text-[#faf6ee]`}
        >
          {isFullscreen ? (
            <Minimize2 className={deskIconGlyph} />
          ) : (
            <Maximize2 className={deskIconGlyph} />
          )}
        </button>
      </div>

      {/* ====================================================================
       * Physical Top-Edge Bookmark Tabs anchored & scaled to the 3D Book
       * ================================================================== */}
      <nav
        aria-label="Book chapters"
        style={{
          left: tabsCenterX !== undefined ? `${tabsCenterX}px` : '50%',
          top: `${tabsTop}px`,
          transform: `translateX(-50%) scale(${tabScale})`,
          transformOrigin: 'center bottom',
        }}
        className={`fixed z-20 flex items-end justify-center gap-1.5 whitespace-nowrap transition-opacity duration-300 ${
          !isCompactLandscape ? 'hidden md:flex' : 'flex'
        } ${
          visible
            ? isFlipping
              ? 'pointer-events-none opacity-55'
              : 'pointer-events-none opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        {pages.map((page) => {
          const isActive = page.id === activePage;
          return (
            <button
              key={page.id}
              type="button"
              onClick={() => handleNavigate(page.id)}
              aria-current={isActive ? 'page' : undefined}
              disabled={isFlipping}
              className={`group relative flex items-center justify-center rounded-t-[6px] border border-b-0 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d4aa5a] ${
                visible && !isFlipping
                  ? 'pointer-events-auto'
                  : 'pointer-events-none'
              } ${
                isActive
                  ? 'h-[33px] border-[#b08a4b]/80 bg-[#fbf6eb] px-3.5 text-[#1e1510] shadow-[0_-3px_12px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.85)]'
                  : 'h-[26px] border-[#b08a4b]/45 bg-[#e3d4bc]/90 px-3 text-[#2e2219] shadow-[0_-1px_5px_rgba(0,0,0,0.2)] hover:h-[31px] hover:bg-[#f7efe1] hover:text-[#1e1510]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] rounded-t-[6px] bg-[#6b2737]"
                />
              )}

              <span className="flex items-baseline gap-1 whitespace-nowrap">
                <span
                  className={`font-serif italic text-[12px] ${
                    isActive
                      ? 'font-bold text-[#6b2737]'
                      : 'font-semibold text-[#5e4422] group-hover:text-[#6b2737]'
                  }`}
                >
                  {page.numeral}.
                </span>
                <span
                  className={`font-sans text-[11px] uppercase tracking-[0.11em] ${
                    isActive ? 'font-bold' : 'font-semibold'
                  }`}
                >
                  {page.shortLabel}
                </span>
              </span>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
       * Fallback Compact Mobile Header (only when portrait/WebGL fallback)
       * ================================================================== */}
      {!isCompactLandscape && (
        <header
          aria-hidden={!visible}
          className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between border-b border-[#d4aa5a]/20 bg-[#1a110d]/92 px-3 py-2 text-[#faf6ee] backdrop-blur-md transition-opacity duration-300 md:hidden ${
            visible
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0'
          }`}
        >
          <span className="font-serif italic text-sm text-[#e6c989]">
            {currentChapter.numeral}. {currentChapter.title}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onReplayOpening}
              aria-label="Replay book opening"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4aa5a]/30 text-[#d4aa5a]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen((prev) => !prev)}
              aria-expanded={mobileDrawerOpen}
              aria-label="Toggle chapters"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4aa5a]/30 text-[#faf6ee]"
            >
              {mobileDrawerOpen ? (
                <X className="h-4 w-4 text-[#d4aa5a]" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>

          <AnimatePresence>
            {mobileDrawerOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-x-0 top-[49px] overflow-hidden border-b border-[#d4aa5a]/25 bg-[#faf4e8] text-[#221812] shadow-lg"
              >
                <div className="divide-y divide-ink/10 px-4 py-2">
                  {pages.map((page) => {
                    const isActive = page.id === activePage;
                    return (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => handleNavigate(page.id)}
                        className={`flex w-full items-baseline justify-between py-2.5 text-left ${
                          isActive ? 'font-semibold text-[#6b2737]' : 'text-[#221812]'
                        }`}
                      >
                        <span className="font-display text-sm">{page.title}</span>
                        <span className="font-serif italic text-xs">
                          {page.numeral}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      )}
    </>
  );
}
