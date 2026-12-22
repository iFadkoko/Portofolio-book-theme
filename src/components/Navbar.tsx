'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Gauge, Rotate3d, RotateCcw, Menu, X } from 'lucide-react';
import type { BookPageMeta, PageId } from '@/types/portfolio';
import type {
  GraphicsPreset,
  ResolvedQualityTier,
  ScreenRect,
} from '@/components/three/BookSceneWrapper';

export interface NavbarProps {
  pages: BookPageMeta[];
  activePage: PageId;
  bookSpineTitle: string;
  editionYear: string;
  onSelectPage: (page: PageId) => void;
  onReplayOpening: () => void;
  onToggleInspect?: () => void;
  graphicsPreset?: GraphicsPreset;
  graphicsTier?: ResolvedQualityTier;
  onCycleGraphicsPreset?: () => void;
  /** Projected screen rectangle of the open 3D book outer cover. */
  bookOuterRect?: ScreenRect | null;
  /** True on short-height landscape phones (<= 540px tall). */
  isCompactLandscape?: boolean;
  visible: boolean;
  isFlipping?: boolean;
  isWebGLFallback?: boolean;
}

const PRESET_LABEL: Record<GraphicsPreset, string> = {
  auto: 'Auto',
  high: 'High',
  eco: 'Eco',
};

/**
 * Book-Integrated Editorial Navigation
 * ---------------------------------------------------------------------------
 * - Standard Desktop (`!isCompactLandscape`): floating top desk bar + physical
 *   top-edge bookmark tabs anchored right above the open 3D book.
 * - Compact Landscape Smartphone (`isCompactLandscape`): hides the top bar to
 *   maximize reading height, places thumb-friendly controls in left/right desk
 *   margins, and shows ultra-slim top bookmark tabs (`I..VI`).
 */
export function Navbar({
  pages,
  activePage,
  bookSpineTitle,
  editionYear,
  onSelectPage,
  onReplayOpening,
  onToggleInspect,
  graphicsPreset = 'auto',
  graphicsTier = 'high',
  onCycleGraphicsPreset,
  bookOuterRect,
  isCompactLandscape = false,
  visible,
  isFlipping = false,
  isWebGLFallback = false,
}: NavbarProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const currentChapter = pages.find((p) => p.id === activePage) ?? pages[0];

  const handleNavigate = (pageId: PageId) => {
    if (isFlipping) return;
    onSelectPage(pageId);
    setMobileDrawerOpen(false);
  };

  // Position top-edge bookmark tabs directly along the upper rim of the 3D book
  const tabsLeft = bookOuterRect
    ? Math.max(isCompactLandscape ? 48 : 16, bookOuterRect.left + (isCompactLandscape ? 14 : 28))
    : 64;
  const tabsWidth = bookOuterRect
    ? Math.max(240, bookOuterRect.width - (isCompactLandscape ? 28 : 56))
    : 640;
  const tabsTop = bookOuterRect
    ? isCompactLandscape
      ? Math.max(4, bookOuterRect.top - 22)
      : Math.max(52, bookOuterRect.top - 29)
    : 56;

  return (
    <>
      {/* ====================================================================
       * STANDARD DESKTOP: Subtle Floating Atelier Desk Bar
       * ================================================================== */}
      {!isCompactLandscape && (
        <div
          aria-hidden={!visible}
          className={`pointer-events-none fixed inset-x-4 top-2.5 z-30 hidden items-center justify-between gap-3 transition-opacity duration-300 md:flex ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Left Atelier Masthead Pill */}
          <button
            type="button"
            onClick={() => handleNavigate(1)}
            className={`group flex items-center gap-2.5 rounded-full border border-[#d4aa5a]/30 bg-[#1c130e]/80 px-3 py-1.5 text-left shadow-lg shadow-black/40 backdrop-blur-md transition hover:border-[#d4aa5a]/60 hover:bg-[#2a1d15]/90 ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            aria-label="Return to Chapter I: Cover & Prelude"
          >
            <span className="relative flex h-7 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f5efe4]/95 ring-1 ring-[#d4aa5a]/40">
              <Image
                src="/assets/navbar/navbar-open-book.webp"
                alt="Open folio book emblem"
                width={48}
                height={36}
                className="h-8 w-10 max-w-none object-cover mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </span>
            <div className="pr-1 leading-tight">
              <span className="block font-display text-xs font-semibold tracking-wide text-[#faf6ee]">
                {bookSpineTitle} ·{' '}
                <span className="text-[#d4aa5a]">Éd. {editionYear}</span>
              </span>
              <span className="block font-serif italic text-[11px] text-[#eadec9]/75">
                {currentChapter.frenchTag} — {currentChapter.title}
              </span>
            </div>
          </button>

          {/* Right Controls: GPU Mode, Inspect 3D, Keyboard Hint + Replay */}
          <div
            className={`flex items-center gap-2 ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {!isWebGLFallback && onCycleGraphicsPreset && (
              <button
                type="button"
                onClick={onCycleGraphicsPreset}
                title={`Client GPU quality: ${PRESET_LABEL[graphicsPreset]} (active tier: ${graphicsTier}). Click to cycle Auto / High / Eco.`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d4aa5a]/25 bg-[#1c130e]/80 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#eadec9]/85 shadow-lg shadow-black/40 backdrop-blur-md transition hover:border-[#d4aa5a]/65 hover:text-[#faf6ee]"
              >
                <Gauge
                  className={`h-3 w-3 ${
                    graphicsPreset === 'eco'
                      ? 'text-[#8ea889]'
                      : graphicsPreset === 'high'
                        ? 'text-[#e2be74]'
                        : 'text-[#d4aa5a]'
                  }`}
                />
                <span>{PRESET_LABEL[graphicsPreset]}</span>
              </button>
            )}

            {!isWebGLFallback && onToggleInspect && (
              <button
                type="button"
                onClick={onToggleInspect}
                disabled={isFlipping}
                title="Orbit & inspect the open 3D book in 360°"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#d4aa5a]/35 bg-[#1c130e]/85 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#eadec9] shadow-lg shadow-black/40 backdrop-blur-md transition hover:border-[#d4aa5a]/75 hover:bg-[#4e1d29]/85 hover:text-[#faf6ee] disabled:opacity-50"
              >
                <Rotate3d className="h-3.5 w-3.5 text-[#d4aa5a] transition-transform duration-300 group-hover:rotate-12" />
                <span>Inspect 3D</span>
              </button>
            )}

            <span className="hidden items-center gap-1.5 rounded-full border border-[#eadec9]/15 bg-[#1c130e]/70 px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#eadec9]/70 backdrop-blur-md xl:inline-flex">
              <span className="rounded border border-[#eadec9]/25 px-1 py-0.5 text-[9px] text-[#d4aa5a]">
                ←
              </span>
              <span className="rounded border border-[#eadec9]/25 px-1 py-0.5 text-[9px] text-[#d4aa5a]">
                →
              </span>
              <span>Turn Page</span>
            </span>

            <button
              type="button"
              onClick={onReplayOpening}
              title="Close journal & replay the 3D book opening animation"
              className="group flex items-center gap-2 rounded-full border border-[#d4aa5a]/35 bg-[#1c130e]/85 px-2.5 py-1 pr-3 text-xs text-[#faf6ee] shadow-lg shadow-black/40 backdrop-blur-md transition hover:border-[#d4aa5a]/75 hover:bg-[#4e1d29]/85"
            >
              <span className="relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f5efe4]/95">
                <Image
                  src="/assets/navbar/navbar-closed-journal.webp"
                  alt="Closed hardcover journal"
                  width={36}
                  height={36}
                  className="h-8 w-8 max-w-none object-cover mix-blend-multiply transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                />
              </span>
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#eadec9] group-hover:text-[#faf6ee]">
                Replay
              </span>
              <RotateCcw className="h-3 w-3 text-[#d4aa5a] transition-transform duration-300 group-hover:-rotate-45" />
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
       * COMPACT LANDSCAPE SMARTPHONE: Side Margin Thumb Controls
       * ================================================================== */}
      {isCompactLandscape && (
        <>
          {/* Left margin: Home emblem + current Roman numeral */}
          <div
            aria-hidden={!visible}
            className={`fixed left-2 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-2 transition-opacity duration-300 ${
              visible
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={() => handleNavigate(1)}
              aria-label="Back to Cover & Prelude"
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#d4aa5a]/45 bg-[#f5efe4]/95 shadow-lg shadow-black/50"
            >
              <Image
                src="/assets/navbar/navbar-open-book.webp"
                alt="Open book"
                width={44}
                height={34}
                className="h-9 w-11 max-w-none object-cover mix-blend-multiply"
                priority
              />
            </button>

            <span className="rounded-full border border-[#d4aa5a]/30 bg-[#1c130e]/85 px-2 py-1 font-serif text-[10px] font-semibold italic text-[#d4aa5a] backdrop-blur-md">
              {currentChapter.numeral}/VI
            </span>
          </div>

          {/* Right margin: Inspect 3D, GPU switcher & Replay */}
          <div
            aria-hidden={!visible}
            className={`fixed right-2 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-2 transition-opacity duration-300 ${
              visible
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            {!isWebGLFallback && onToggleInspect && (
              <button
                type="button"
                disabled={isFlipping}
                onClick={onToggleInspect}
                aria-label="Inspect 3D book"
                title="Inspect 3D"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4aa5a]/40 bg-[#1c130e]/88 text-[#d4aa5a] shadow-lg shadow-black/50 backdrop-blur-md active:scale-95"
              >
                <Rotate3d className="h-4 w-4" />
              </button>
            )}

            {!isWebGLFallback && onCycleGraphicsPreset && (
              <button
                type="button"
                onClick={onCycleGraphicsPreset}
                aria-label={`GPU quality ${PRESET_LABEL[graphicsPreset]}`}
                title={`GPU: ${PRESET_LABEL[graphicsPreset]} (${graphicsTier})`}
                className="flex h-9 w-9 flex-col items-center justify-center rounded-full border border-[#d4aa5a]/30 bg-[#1c130e]/88 text-[7px] font-semibold uppercase tracking-wide text-[#eadec9] shadow-lg shadow-black/50 backdrop-blur-md active:scale-95"
              >
                <Gauge className="h-3 w-3 text-[#d4aa5a]" />
                <span>{PRESET_LABEL[graphicsPreset]}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onReplayOpening}
              aria-label="Replay book opening"
              title="Replay opening"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4aa5a]/40 bg-[#1c130e]/88 text-[#d4aa5a] shadow-lg shadow-black/50 backdrop-blur-md active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </>
      )}

      {/* ====================================================================
       * PHYSICAL TOP-EDGE BOOKMARK TABS (Desktop & Compact Landscape Phones)
       * ================================================================== */}
      <nav
        aria-label="Book chapter bookmark tabs"
        style={{
          left: `${tabsLeft}px`,
          top: `${tabsTop}px`,
          width: `${tabsWidth}px`,
        }}
        className={`fixed z-20 items-end justify-center px-1 transition-opacity duration-300 ${
          isCompactLandscape ? 'flex gap-1' : 'hidden gap-1.5 px-2 md:flex'
        } ${
          visible
            ? isFlipping
              ? 'pointer-events-none opacity-65'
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
              className={`group relative flex items-center justify-center overflow-hidden rounded-t-[5px] border border-b-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4aa5a]/70 ${
                visible && !isFlipping
                  ? 'pointer-events-auto'
                  : 'pointer-events-none'
              } ${
                isCompactLandscape
                  ? isActive
                    ? 'h-[23px] px-2 border-[#b08a4b]/75 bg-[#faf6ee] text-[#241b15] shadow-[0_-2px_8px_rgba(0,0,0,0.3)]'
                    : 'h-[19px] px-1.5 border-[#b08a4b]/35 bg-[#e6d7be]/92 text-[#5c4838]'
                  : isActive
                    ? 'h-[34px] px-3 lg:px-4 border-[#b08a4b]/70 bg-[#faf6ee] text-[#241b15] shadow-[0_-4px_14px_rgba(0,0,0,0.32)]'
                    : 'h-[26px] px-3 lg:px-4 border-[#b08a4b]/35 bg-[#e6d7be]/92 text-[#5c4838] hover:h-[31px] hover:bg-[#f5efe4] hover:text-[#241b15]'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                >
                  <Image
                    src="/assets/navbar/navbar-bookmark-tab.webp"
                    alt=""
                    width={160}
                    height={60}
                    className="h-full w-full object-cover mix-blend-multiply"
                  />
                </span>
              )}

              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#6b2737]"
                />
              )}

              <span className="relative z-10 flex items-baseline gap-1 whitespace-nowrap">
                <span
                  className={`font-serif italic ${
                    isCompactLandscape ? 'text-[9px]' : 'text-xs'
                  } ${
                    isActive
                      ? 'font-bold text-[#6b2737]'
                      : 'text-[#856530] group-hover:text-[#6b2737]'
                  }`}
                >
                  {page.numeral}.
                </span>
                <span
                  className={`font-sans font-semibold uppercase ${
                    isCompactLandscape
                      ? 'text-[8px] tracking-[0.06em]'
                      : 'text-[10px] tracking-[0.12em]'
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
       * FALLBACK MOBILE BAR (only when portrait or WebGL fallback < 768px)
       * ================================================================== */}
      {!isCompactLandscape && (
        <header
          aria-hidden={!visible}
          className={`fixed inset-x-0 top-0 z-30 border-b border-[#d4aa5a]/25 bg-[#1a110d]/92 text-[#faf6ee] backdrop-blur-md transition-opacity duration-300 md:hidden ${
            visible
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0'
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-3 py-2">
            <button
              type="button"
              onClick={() => handleNavigate(1)}
              className="flex min-w-0 items-center gap-2 text-left"
            >
              <span className="relative flex h-8 w-9 shrink-0 items-center justify-center overflow-hidden rounded bg-[#f5efe4] ring-1 ring-[#d4aa5a]/40">
                <Image
                  src="/assets/navbar/navbar-open-book.webp"
                  alt="Open folio book emblem"
                  width={48}
                  height={36}
                  className="h-9 w-11 max-w-none object-cover mix-blend-multiply"
                  priority
                />
              </span>
              <div className="min-w-0 leading-tight">
                <span className="block truncate font-display text-sm font-semibold text-[#faf6ee]">
                  Carnet Portfolio
                </span>
                <span className="block truncate font-serif italic text-[11px] text-[#d4aa5a]">
                  {currentChapter.numeral}. {currentChapter.title}
                </span>
              </div>
            </button>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={onReplayOpening}
                aria-label="Close and replay book opening"
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#d4aa5a]/35 bg-[#2a1d15] text-[#d4aa5a]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileDrawerOpen((prev) => !prev)}
                aria-expanded={mobileDrawerOpen}
                aria-label="Toggle chapter index"
                className="flex items-center gap-1 rounded-sm border border-[#d4aa5a]/35 bg-[#2a1d15] px-2.5 py-1.5 text-xs text-[#faf6ee]"
              >
                {mobileDrawerOpen ? (
                  <X className="h-3.5 w-3.5 text-[#d4aa5a]" />
                ) : (
                  <Menu className="h-3.5 w-3.5 text-[#d4aa5a]" />
                )}
                <span className="font-serif italic text-xs">Index</span>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileDrawerOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: 'easeInOut' }}
                className="overflow-hidden border-t border-[#d4aa5a]/20 bg-[#f5efe4] text-[#241b15]"
              >
                <div className="space-y-2.5 px-3 py-3">
                  <div className="flex items-center justify-between text-xs text-[#665344]">
                    <span className="flex items-center gap-1.5 font-serif italic text-sm text-[#6b2737]">
                      <BookOpen className="h-3.5 w-3.5" />
                      Table des Matières
                    </span>
                    <span className="text-[10px] uppercase tracking-widest">
                      {pages.length} Chapters
                    </span>
                  </div>

                  {!isWebGLFallback && (onToggleInspect || onCycleGraphicsPreset) && (
                    <div className="flex items-center gap-2 border-b border-[#241b15]/10 pb-2.5">
                      {onToggleInspect && (
                        <button
                          type="button"
                          onClick={() => {
                            setMobileDrawerOpen(false);
                            onToggleInspect();
                          }}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#6b2737]/40 bg-[#6b2737] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[#faf6ee]"
                        >
                          <Rotate3d className="h-3.5 w-3.5" />
                          <span>Inspect 3D</span>
                        </button>
                      )}
                      {onCycleGraphicsPreset && (
                        <button
                          type="button"
                          onClick={onCycleGraphicsPreset}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#241b15]/20 bg-[#faf6ee] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[#241b15]"
                        >
                          <Gauge className="h-3.5 w-3.5 text-[#6b2737]" />
                          <span>GPU: {PRESET_LABEL[graphicsPreset]}</span>
                        </button>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-1.5">
                    {pages.map((page) => {
                      const isActive = page.id === activePage;
                      return (
                        <button
                          key={page.id}
                          type="button"
                          onClick={() => handleNavigate(page.id)}
                          className={`relative flex items-center justify-between overflow-hidden rounded-sm border p-2.5 text-left ${
                            isActive
                              ? 'border-[#6b2737]/50 bg-[#faf6ee] shadow-sm'
                              : 'border-[#241b15]/10 bg-[#faf6ee]/70'
                          }`}
                        >
                          <div>
                            <p className="font-serif italic text-[11px] text-[#6b2737]">
                              {page.frenchTag}
                            </p>
                            <p className="font-display text-sm font-semibold text-[#241b15]">
                              {page.title}
                            </p>
                          </div>
                          <span
                            className={`font-display text-base ${
                              isActive ? 'font-bold text-[#6b2737]' : 'text-[#856530]'
                            }`}
                          >
                            {page.numeral}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      )}
    </>
  );
}
