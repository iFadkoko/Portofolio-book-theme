'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { BookPageMeta, PageId, PaperTextureVariant } from '@/types/portfolio';
import type { BookPhase, ProjectedBookBounds } from '@/components/three/BookSceneWrapper';

export interface PageTransitionWrapperProps {
  activePage: PageId;
  /** The chapter currently rendered inside the book pages (swaps mid-flip). */
  displayedPage: PageId;
  pages: BookPageMeta[];
  bookSpineTitle: string;
  colophon: string;
  onSelectPage: (page: PageId) => void;
  /** Trigger subtle 3D corner leaf hover lift when hovering Next / Prev buttons. */
  onCornerPeekChange?: (peek: 'next' | 'prev' | null) => void;
  bounds: ProjectedBookBounds | null;
  bookPhase: BookPhase;
  isWebGLFallback?: boolean;
  /** True on short-height landscape phones (<= 540px tall). */
  isCompactLandscape?: boolean;
  leftPage: React.ReactNode;
  rightPage: React.ReactNode;
}

const PAPER_CLASS_BY_VARIANT: Record<PaperTextureVariant, string> = {
  cream: 'paper-cream',
  vintage: 'paper-vintage',
  grid: 'paper-grid',
  kraft: 'paper-kraft',
  linen: 'paper-linen',
  watercolor: 'paper-watercolor',
};

/**
 * PageTransitionWrapper
 * ---------------------------------------------------------------------------
 * Renders the interactive portfolio UI directly inside the open 3D book's
 * projected Left (Verso) and Right (Recto) inner-page rectangles on ALL
 * landscape viewports (desktop AND landscape smartphones).
 *
 * When the user turns a page (`bookPhase === 'flipping'`), this overlay quickly
 * fades out so the real 3D flipping page (`book-flip-page.stl`) sweeps cleanly
 * across the spine, then fades the new chapter back onto the pages once landed.
 */
export function PageTransitionWrapper({
  activePage,
  displayedPage,
  pages,
  bookSpineTitle,
  colophon,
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
  const paperClass =
    PAPER_CLASS_BY_VARIANT[currentMeta.paperVariant] ?? 'paper-cream';

  const isSpreadVisible = bookPhase === 'open';
  const isFlipping = bookPhase === 'flipping';

  // Horizontal touch swipe-to-flip (does not hijack vertical page scrolling)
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
  const outerRect = bounds?.bookOuter;

  const showTwoPageSpread = Boolean(isCompactLandscape || !isWebGLFallback || leftRect);

  const transitionClass = isFlipping
    ? 'transition-opacity duration-[130ms] ease-in'
    : 'transition-opacity duration-[260ms] ease-out';

  return (
    <>
      {/* Optional Leather Frame when WebGL fails to initialize */}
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
           * LEFT PAGE (Verso) projected inside the 3D Book
           * ============================================================== */}
          <article
            aria-label={`Chapter ${currentMeta.numeral} left page`}
            aria-hidden={!isSpreadVisible}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={
              !isWebGLFallback && leftRect
                ? {
                    left: `${leftRect.left}px`,
                    top: `${leftRect.top}px`,
                    width: `${leftRect.width}px`,
                    height: `${leftRect.height}px`,
                  }
                : {
                    left: 'calc(50% - min(45vw, 540px))',
                    top: isCompactLandscape ? '28px' : '88px',
                    width: 'min(45vw, 540px)',
                    height: isCompactLandscape
                      ? 'calc(100vh - 40px)'
                      : 'calc(100vh - 118px)',
                  }
            }
            className={`fixed z-20 flex flex-col overflow-hidden rounded-l-[2px] border border-r-0 border-ink/15 ${paperClass} book-gutter-left ${transitionClass} ${
              isSpreadVisible
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            {/* Running Verso Header */}
            <header
              className={`flex shrink-0 items-center justify-between gap-2 border-b border-ink/15 bg-parchment-50/45 text-ink-muted ${
                isCompactLandscape
                  ? 'px-2.5 py-1 text-[8px]'
                  : 'px-5 py-2.5 text-[10px]'
              }`}
            >
              <span className="truncate font-sans uppercase tracking-[0.16em]">
                {bookSpineTitle}
              </span>
              <span
                className={`shrink-0 font-serif italic text-bordeaux ${
                  isCompactLandscape ? 'text-[9px]' : 'text-xs'
                }`}
              >
                Ch. {currentMeta.numeral}
              </span>
            </header>

            {/* Scrollable Inner Left Page Content */}
            <div
              ref={leftScrollRef}
              className={`book-page-scroll flex-1 overflow-y-auto ${
                isCompactLandscape
                  ? 'book-compact-landscape px-2.5 py-2'
                  : 'px-5 py-4 xl:px-7 xl:py-5'
              }`}
            >
              {leftPage}
            </div>

            {/* Running Verso Footer */}
            <footer
              className={`flex shrink-0 items-center justify-between gap-2 border-t border-ink/15 bg-parchment-50/55 ${
                isCompactLandscape ? 'px-2.5 py-1' : 'px-5 py-2'
              }`}
            >
              {prevMeta ? (
                <button
                  type="button"
                  disabled={isFlipping}
                  onMouseEnter={() => onCornerPeekChange?.('prev')}
                  onMouseLeave={() => onCornerPeekChange?.(null)}
                  onClick={() => onSelectPage(prevMeta.id)}
                  className={`group inline-flex items-center gap-1 rounded-sm border border-ink/20 bg-parchment-50/90 text-ink transition hover:border-bordeaux/50 hover:bg-parchment-100 ${
                    isCompactLandscape
                      ? 'px-1.5 py-0.5 text-[9px]'
                      : 'px-2.5 py-1 text-[10px]'
                  }`}
                >
                  <ChevronLeft className="h-3 w-3 text-bordeaux transition-transform group-hover:-translate-x-0.5" />
                  <span className="font-serif italic text-bordeaux">
                    {prevMeta.numeral}.
                  </span>
                  <span className="font-sans uppercase tracking-wider">
                    {prevMeta.shortLabel}
                  </span>
                </button>
              ) : (
                <span
                  className={`font-serif italic text-ink-faint ${
                    isCompactLandscape ? 'text-[9px]' : 'text-[11px]'
                  }`}
                >
                  Ouverture
                </span>
              )}

              <span
                className={`font-mono tracking-widest text-ink-muted ${
                  isCompactLandscape ? 'text-[9px]' : 'text-[10px]'
                }`}
              >
                p. {displayedPage * 2 - 1}
              </span>
            </footer>
          </article>

          {/* ================================================================
           * RIGHT PAGE (Recto) projected inside the 3D Book
           * ============================================================== */}
          <article
            aria-label={`Chapter ${currentMeta.numeral} right page`}
            aria-hidden={!isSpreadVisible}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={
              !isWebGLFallback && rightRect
                ? {
                    left: `${rightRect.left}px`,
                    top: `${rightRect.top}px`,
                    width: `${rightRect.width}px`,
                    height: `${rightRect.height}px`,
                  }
                : {
                    left: '50%',
                    top: isCompactLandscape ? '28px' : '88px',
                    width: 'min(45vw, 540px)',
                    height: isCompactLandscape
                      ? 'calc(100vh - 40px)'
                      : 'calc(100vh - 118px)',
                  }
            }
            className={`fixed z-20 flex flex-col overflow-hidden rounded-r-[2px] border border-l-0 border-ink/15 ${paperClass} book-gutter-right ${transitionClass} ${
              isSpreadVisible
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            {/* Burgundy silk ribbon bookmark accent at top-right */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 z-10 bg-bordeaux shadow-sm ${
                isCompactLandscape ? 'right-3 h-5 w-3' : 'right-5 h-7 w-4'
              }`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)',
              }}
            />

            {/* Running Recto Header */}
            <header
              className={`flex shrink-0 items-center justify-between gap-2 border-b border-ink/15 bg-parchment-50/45 text-ink-muted ${
                isCompactLandscape
                  ? 'px-2.5 py-1 pr-8 text-[8px]'
                  : 'px-5 py-2.5 pr-12 text-[10px]'
              }`}
            >
              <span
                className={`truncate font-serif italic text-ink-soft ${
                  isCompactLandscape ? 'text-[9px]' : 'text-xs'
                }`}
              >
                {currentMeta.frenchTag}
              </span>
              <span
                className={`shrink-0 font-mono font-semibold tracking-widest text-bordeaux ${
                  isCompactLandscape ? 'text-[8px]' : 'text-[10px]'
                }`}
              >
                0{displayedPage}/0{pages.length}
              </span>
            </header>

            {/* Scrollable Inner Right Page Content */}
            <div
              ref={rightScrollRef}
              className={`book-page-scroll flex-1 overflow-y-auto ${
                isCompactLandscape
                  ? 'book-compact-landscape px-2.5 py-2'
                  : 'px-5 py-4 xl:px-7 xl:py-5'
              }`}
            >
              {rightPage}
            </div>

            {/* Running Recto Footer */}
            <footer
              className={`relative flex shrink-0 items-center justify-between gap-2 border-t border-ink/15 bg-parchment-50/55 ${
                isCompactLandscape ? 'px-2.5 py-1' : 'px-5 py-2'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono tracking-widest text-ink-muted ${
                    isCompactLandscape ? 'text-[9px]' : 'text-[10px]'
                  }`}
                >
                  p. {displayedPage * 2}
                </span>

                {!isCompactLandscape && (
                  <>
                    <span
                      className="hidden text-brass/60 lg:inline"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <div
                      className="hidden items-center gap-0.5 lg:flex"
                      role="navigation"
                      aria-label="Folio page numbers"
                    >
                      {pages.map((p) => {
                        const active = p.id === activePage;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            disabled={isFlipping}
                            onClick={() => onSelectPage(p.id)}
                            aria-label={`Turn to page ${p.id}: ${p.title}`}
                            aria-current={active ? 'page' : undefined}
                            className={`h-5 min-w-[1.35rem] rounded-sm px-1 font-serif text-[10px] transition ${
                              active
                                ? 'bg-bordeaux font-semibold text-parchment-50 shadow-sm'
                                : 'text-ink-muted hover:bg-parchment-200/80 hover:text-ink'
                            }`}
                          >
                            {p.numeral}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              {nextMeta ? (
                <button
                  type="button"
                  disabled={isFlipping}
                  onMouseEnter={() => onCornerPeekChange?.('next')}
                  onMouseLeave={() => onCornerPeekChange?.(null)}
                  onClick={() => onSelectPage(nextMeta.id)}
                  className={`group inline-flex items-center gap-1 rounded-sm border border-bordeaux/40 bg-bordeaux text-parchment-50 shadow-sm transition hover:bg-bordeaux-dark ${
                    isCompactLandscape
                      ? 'px-2 py-0.5 text-[9px]'
                      : 'px-2.5 py-1 text-[10px]'
                  }`}
                >
                  <span className="font-sans uppercase tracking-wider">
                    {nextMeta.shortLabel}
                  </span>
                  <span className="font-serif italic text-parchment-200">
                    ({nextMeta.numeral})
                  </span>
                  <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isFlipping}
                  onClick={() => onSelectPage(1)}
                  className={`inline-flex items-center gap-1 rounded-sm border border-ink/20 bg-parchment-50/90 text-ink transition hover:border-bordeaux/50 ${
                    isCompactLandscape
                      ? 'px-2 py-0.5 text-[9px]'
                      : 'px-2.5 py-1 text-[10px]'
                  }`}
                >
                  <span className="font-serif italic text-bordeaux">Fin</span>
                  <span className="text-ink-muted">·</span>
                  <span className="uppercase tracking-wider">Cover</span>
                </button>
              )}

              {nextMeta && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 bg-gradient-to-tl from-ink/15 via-parchment-200/70 to-transparent"
                />
              )}
            </footer>
          </article>
        </>
      )}

      {/* Subtle Colophon Line floating underneath the open 3D book (desktop only) */}
      {!isCompactLandscape && !isWebGLFallback && outerRect && (
        <p
          aria-hidden={!isSpreadVisible}
          style={{
            top: `${Math.min(
              (bounds?.viewportHeight ?? 800) - 22,
              outerRect.top + outerRect.height + 6
            )}px`,
          }}
          className={`pointer-events-none fixed inset-x-0 z-10 hidden text-center font-serif italic text-[11px] text-[#eadec9]/55 transition-opacity duration-300 md:block ${
            isSpreadVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {colophon}
        </p>
      )}

      {/* Fallback single-folio view only if WebGL fails & no bounds exist */}
      {!showTwoPageSpread && (
        <article
          aria-label={`Chapter ${currentMeta.numeral}: ${currentMeta.title}`}
          aria-hidden={!isSpreadVisible}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={`fixed inset-x-3 bottom-3 top-[72px] z-20 flex flex-col overflow-hidden rounded-[4px] border border-ink/25 shadow-page ${paperClass} ${transitionClass} ${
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
            <div className="relative flex items-center" aria-hidden="true">
              <div className="editorial-rule w-full" />
              <span className="mx-2.5 text-[9px] text-brass">◆</span>
              <div className="editorial-rule w-full" />
            </div>
            <div>{rightPage}</div>
          </div>
        </article>
      )}
    </>
  );
}
