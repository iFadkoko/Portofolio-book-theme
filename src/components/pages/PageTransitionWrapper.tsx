'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { BookPageMeta, PageId } from '@/types/portfolio';
import type { BookPhase, ProjectedBookBounds } from '@/components/three/BookSceneWrapper';

export interface PageTransitionWrapperProps {
  activePage: PageId;
  /** The chapter currently rendered inside the book pages (swaps mid-flip). */
  displayedPage: PageId;
  pages: BookPageMeta[];
  onSelectPage: (page: PageId) => void;
  /** Trigger subtle 3D corner leaf hover lift when hovering Next / Prev buttons. */
  onCornerPeekChange?: (peek: 'next' | 'prev' | null) => void;
  bounds: ProjectedBookBounds | null;
  bookPhase: BookPhase;
  isWebGLFallback?: boolean;
  /** True on short-height landscape phones (<= 540px tall) — uses crisp native 1:1 mobile tokens. */
  isCompactLandscape?: boolean;
  leftPage: React.ReactNode;
  rightPage: React.ReactNode;
}

/**
 * Canonical inner book page width for tablet / laptop / desktop proportional scaling.
 * Compact landscape phones skip transform-shrinking and render at native 1:1 with
 * dedicated readable `--bk-*` clamp() tokens in `.book-page-mobile`.
 */
const CANONICAL_PAGE_W = 390;

function computeDesktopPageScale(rectWidth: number): number {
  return Math.min(1.18, Math.max(0.82, rectWidth / CANONICAL_PAGE_W));
}

/**
 * PageTransitionWrapper — Transparent Ink-on-3D-Paper Spread
 * ---------------------------------------------------------------------------
 * - Compact landscape phones: native 1:1 crisp readable text (no blurry transform shrink).
 * - Tablets / iPads / laptops / desktops: proportional canonical 390px page scaling.
 */
export function PageTransitionWrapper({
  activePage,
  displayedPage,
  pages,
  onSelectPage,
  onCornerPeekChange,
  bounds,
  bookPhase,
  isWebGLFallback = false,
  isCompactLandscape = false,
  leftPage,
  rightPage,
}: PageTransitionWrapperProps) {
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const fallbackScrollRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (leftScrollRef.current) leftScrollRef.current.scrollTop = 0;
    if (rightScrollRef.current) rightScrollRef.current.scrollTop = 0;
    if (fallbackScrollRef.current) fallbackScrollRef.current.scrollTop = 0;
    onCornerPeekChange?.(null);
  }, [displayedPage, onCornerPeekChange]);

  const currentMeta = pages.find((p) => p.id === displayedPage) ?? pages[0];
  const prevMeta = pages.find((p) => p.id === ((activePage - 1) as PageId));
  const nextMeta = pages.find((p) => p.id === ((activePage + 1) as PageId));

  const isSpreadVisible = bookPhase === 'open';
  const isFlipping = bookPhase === 'flipping';

  // Horizontal touch swipe-to-flip (does not hijack vertical reading scroll)
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (!isSpreadVisible || isFlipping || e.touches.length !== 1) return;
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    },
    [isSpreadVisible, isFlipping]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (
        !start ||
        !isSpreadVisible ||
        isFlipping ||
        e.changedTouches.length !== 1
      ) {
        return;
      }
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0 && nextMeta) {
          onSelectPage(nextMeta.id);
        } else if (dx > 0 && prevMeta) {
          onSelectPage(prevMeta.id);
        }
      }
    },
    [isSpreadVisible, isFlipping, nextMeta, prevMeta, onSelectPage]
  );

  const leftRect = bounds?.leftPage;
  const rightRect = bounds?.rightPage;

  const showTwoPageSpread = Boolean(
    isCompactLandscape || !isWebGLFallback || leftRect
  );

  const surfaceClass = isWebGLFallback
    ? 'paper-cream border border-ink/15 shadow-inner'
    : 'book-ink-page bg-transparent';

  const tokenClass = isCompactLandscape ? 'book-page-mobile' : 'book-page-root';

  const transitionClass = isFlipping
    ? 'transition-opacity duration-[130ms] ease-in'
    : 'transition-opacity duration-[260ms] ease-out';

  const leftFolioNum = String(displayedPage * 2 - 1).padStart(2, '0');
  const rightFolioNum = String(displayedPage * 2).padStart(2, '0');

  const useProjected = !isWebGLFallback && Boolean(leftRect && rightRect);
  const useTransformScale = useProjected && !isCompactLandscape;

  const leftScale =
    useTransformScale && leftRect ? computeDesktopPageScale(leftRect.width) : 1;
  const rightScale =
    useTransformScale && rightRect
      ? computeDesktopPageScale(rightRect.width)
      : 1;

  const leftInnerStyle: React.CSSProperties | undefined =
    useTransformScale && leftRect
      ? {
          width: `${leftRect.width / leftScale}px`,
          height: `${leftRect.height / leftScale}px`,
          transform: `scale(${leftScale})`,
          transformOrigin: 'top left',
        }
      : undefined;

  const rightInnerStyle: React.CSSProperties | undefined =
    useTransformScale && rightRect
      ? {
          width: `${rightRect.width / rightScale}px`,
          height: `${rightRect.height / rightScale}px`,
          transform: `scale(${rightScale})`,
          transformOrigin: 'top left',
        }
      : undefined;

  return (
    <>
      {/* Optional Leather Frame only when WebGL fails to initialize */}
      {isWebGLFallback && (
        <div
          aria-hidden="true"
          className="fixed inset-x-4 bottom-6 top-[78px] z-10 hidden rounded-md border-4 border-[#c9a252]/60 bg-[#4e1d29] p-3 shadow-2xl md:block"
        >
          <div className="h-full w-full rounded-sm border border-[#1d140e]/40 bg-[#f0e4ce]/95 shadow-inner" />
        </div>
      )}

      {showTwoPageSpread && (
        <>
          {/* ================================================================
           * LEFT PAGE (Verso)
           * ============================================================== */}
          <article
            aria-label={`Chapter ${currentMeta.numeral} left page`}
            aria-hidden={!isSpreadVisible}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={
              useProjected && leftRect
                ? {
                    left: `${leftRect.left}px`,
                    top: `${leftRect.top}px`,
                    width: `${leftRect.width}px`,
                    height: `${leftRect.height}px`,
                  }
                : {
                    left: 'calc(50% - min(45vw, 480px))',
                    top: isCompactLandscape ? '28px' : '88px',
                    width: 'min(45vw, 480px)',
                    height: isCompactLandscape
                      ? 'calc(100vh - 40px)'
                      : 'calc(100vh - 118px)',
                  }
            }
            className={`fixed z-20 overflow-hidden ${surfaceClass} ${tokenClass} ${transitionClass} ${
              isSpreadVisible
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            <div style={leftInnerStyle} className="flex h-full w-full flex-col">
              <div
                ref={leftScrollRef}
                style={{
                  paddingLeft: 'var(--bk-pad-x)',
                  paddingRight: 'var(--bk-pad-x)',
                  paddingTop: 'var(--bk-pad-y)',
                  paddingBottom: '6px',
                }}
                className="book-page-scroll flex-1 overflow-y-auto"
              >
                {leftPage}
              </div>

              <footer
                style={{
                  marginLeft: 'var(--bk-pad-x)',
                  marginRight: 'var(--bk-pad-x)',
                }}
                className={`flex shrink-0 items-center justify-between gap-2 border-t border-ink/10 ${
                  isCompactLandscape ? 'py-1' : 'py-2'
                }`}
              >
                {prevMeta ? (
                  <button
                    type="button"
                    disabled={isFlipping}
                    onMouseEnter={() => onCornerPeekChange?.('prev')}
                    onMouseLeave={() => onCornerPeekChange?.(null)}
                    onClick={() => onSelectPage(prevMeta.id)}
                    className="group inline-flex items-center gap-0.5 font-serif text-[length:var(--bk-sub)] font-semibold italic text-[#2e2219] transition hover:text-bordeaux"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                    <span>{prevMeta.shortLabel}</span>
                  </button>
                ) : (
                  <span className="h-3" aria-hidden="true" />
                )}

                <span className="font-serif text-[length:var(--bk-meta)] font-semibold tracking-widest text-[#4b3b2f]">
                  {leftFolioNum}
                </span>
              </footer>
            </div>
          </article>

          {/* ================================================================
           * RIGHT PAGE (Recto)
           * ============================================================== */}
          <article
            aria-label={`Chapter ${currentMeta.numeral} right page`}
            aria-hidden={!isSpreadVisible}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={
              useProjected && rightRect
                ? {
                    left: `${rightRect.left}px`,
                    top: `${rightRect.top}px`,
                    width: `${rightRect.width}px`,
                    height: `${rightRect.height}px`,
                  }
                : {
                    left: '50%',
                    top: isCompactLandscape ? '28px' : '88px',
                    width: 'min(45vw, 480px)',
                    height: isCompactLandscape
                      ? 'calc(100vh - 40px)'
                      : 'calc(100vh - 118px)',
                  }
            }
            className={`fixed z-20 overflow-hidden ${surfaceClass} ${tokenClass} ${transitionClass} ${
              isSpreadVisible
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            <div style={rightInnerStyle} className="flex h-full w-full flex-col">
              <div
                ref={rightScrollRef}
                style={{
                  paddingLeft: 'var(--bk-pad-x)',
                  paddingRight: 'var(--bk-pad-x)',
                  paddingTop: 'var(--bk-pad-y)',
                  paddingBottom: '6px',
                }}
                className="book-page-scroll flex-1 overflow-y-auto"
              >
                {rightPage}
              </div>

              <footer
                style={{
                  marginLeft: 'var(--bk-pad-x)',
                  marginRight: 'var(--bk-pad-x)',
                }}
                className={`flex shrink-0 items-center justify-between gap-2 border-t border-ink/10 ${
                  isCompactLandscape ? 'py-1' : 'py-2'
                }`}
              >
                <span className="font-serif text-[length:var(--bk-meta)] font-semibold tracking-widest text-[#4b3b2f]">
                  {rightFolioNum}
                </span>

                {nextMeta ? (
                  <button
                    type="button"
                    disabled={isFlipping}
                    onMouseEnter={() => onCornerPeekChange?.('next')}
                    onMouseLeave={() => onCornerPeekChange?.(null)}
                    onClick={() => onSelectPage(nextMeta.id)}
                    className="group inline-flex items-center gap-0.5 font-serif text-[length:var(--bk-sub)] font-semibold italic text-bordeaux transition hover:text-bordeaux-dark"
                  >
                    <span>{nextMeta.shortLabel}</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isFlipping}
                    onClick={() => onSelectPage(1)}
                    className="group inline-flex items-center gap-0.5 font-serif text-[length:var(--bk-sub)] font-semibold italic text-bordeaux transition hover:text-bordeaux-dark"
                  >
                    <span>Cover</span>
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
              </footer>
            </div>
          </article>
        </>
      )}

      {/* Fallback single-folio view only if WebGL fails & no bounds exist */}
      {!showTwoPageSpread && (
        <article
          aria-label={`Chapter ${currentMeta.numeral}: ${currentMeta.title}`}
          aria-hidden={!isSpreadVisible}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={`book-page-root fixed inset-x-3 bottom-3 top-[64px] z-20 flex flex-col overflow-hidden rounded-[4px] border border-ink/20 paper-cream shadow-page ${transitionClass} ${
            isSpreadVisible
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0'
          }`}
        >
          <div
            ref={fallbackScrollRef}
            className="book-page-scroll flex-1 space-y-6 overflow-y-auto px-4 py-4"
          >
            <div>{leftPage}</div>
            <div className="editorial-rule w-full" aria-hidden="true" />
            <div>{rightPage}</div>
          </div>
        </article>
      )}
    </>
  );
}
