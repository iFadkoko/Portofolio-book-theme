'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import type { ExperienceType, PageId } from '@/types/portfolio';
import { Navbar } from '@/components/Navbar';
import { OrientationAndLoadGate } from '@/components/OrientationAndLoadGate';
import {
  BookSceneWrapper,
  type BookLoadProgress,
  type BookPhase,
  type GraphicsPreset,
  type ProjectedBookBounds,
} from '@/components/three/BookSceneWrapper';
import { useGraphicsProfile } from '@/components/three/useGraphicsProfile';
import { useViewportOrientation } from '@/hooks/useViewportOrientation';
import {
  AboutLeftPage,
  AboutRightPage,
  ContactLeftPage,
  ContactRightPage,
  ExperienceLeftPage,
  ExperienceRightPage,
  HeroLeftPage,
  HeroRightPage,
  PageTransitionWrapper,
  ProjectsLeftPage,
  ProjectsRightPage,
  SkillsLeftPage,
  SkillsRightPage,
} from '@/components/pages';

const MID_FLIP_SWAP_MS = 300;
const PRESET_CYCLE: GraphicsPreset[] = ['auto', 'high', 'eco'];

function formatAssetLabel(rawPath: string): string {
  if (!rawPath) return '';
  const parts = rawPath.split('/');
  return parts[parts.length - 1] || rawPath;
}

/**
 * Interactive 3D Editorial Book Portfolio — Main UI Shell
 * ---------------------------------------------------------------------------
 * 100% client-side static architecture (zero server compute load):
 * 1. Verifies Landscape orientation on smartphones (blocks portrait mode).
 * 2. Preloads all 3D `.stl` models & `.webp` textures on the client with live progress.
 * 3. Only opens the 3D book once orientation is landscape & assets are ready.
 * 4. Projects all 6 chapters inside the open 3D book's left & right pages on
 *    both desktop and landscape smartphones.
 */
export default function HomePage() {
  const [activePage, setActivePage] = useState<PageId>(1);
  const [displayedPage, setDisplayedPage] = useState<PageId>(1);
  const [bookPhase, setBookPhase] = useState<BookPhase>('closed');
  const [bookBounds, setBookBounds] = useState<ProjectedBookBounds | null>(null);
  const [replayTrigger, setReplayTrigger] = useState<number>(0);
  const [isWebGLFallback, setIsWebGLFallback] = useState<boolean>(false);
  const [isInspecting, setIsInspecting] = useState<boolean>(false);
  const [cornerPeek, setCornerPeek] = useState<'next' | 'prev' | null>(null);

  // Client-side orientation gate & 3D preload state
  const orientation = useViewportOrientation();
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [currentAssetLabel, setCurrentAssetLabel] = useState<string>('');
  const [isModelReady, setIsModelReady] = useState<boolean>(false);
  const [forceContinue, setForceContinue] = useState<boolean>(false);
  const [isGateDismissed, setIsGateDismissed] = useState<boolean>(false);

  const graphicsProfile = useGraphicsProfile();

  // Shared filter state across Left & Right pages of Chapters IV and V
  const [projectCategory, setProjectCategory] = useState<string>('ALL');
  const [experienceFilter, setExperienceFilter] = useState<
    'all' | ExperienceType
  >('all');

  const swapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSwapTimer = useCallback(() => {
    if (swapTimerRef.current) {
      clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearSwapTimer, [clearSwapTimer]);

  // Dismiss preloader smoothly once landscape orientation AND client 3D models are ready
  const isReadyToEnter =
    orientation.hasCheckedOrientation &&
    !orientation.isPortraitBlocked &&
    (isModelReady || isWebGLFallback || forceContinue);

  useEffect(() => {
    if (!isReadyToEnter || isGateDismissed) return;
    const timer = setTimeout(() => {
      setIsGateDismissed(true);
    }, 450);
    return () => clearTimeout(timer);
  }, [isReadyToEnter, isGateDismissed]);

  const effectiveIsInspecting = isInspecting && !orientation.isPortraitBlocked;

  // Sync optional initial URL hash (e.g. #projects) & browser hash navigation
  useEffect(() => {
    let cancelled = false;

    const syncFromHash = () => {
      if (cancelled) return;
      const hash = window.location.hash.replace('#', '').trim().toLowerCase();
      if (!hash) return;
      const matched = portfolioData.pages.find((p) => p.slug === hash);
      if (matched) {
        setActivePage(matched.id);
        setDisplayedPage(matched.id);
      }
    };

    queueMicrotask(syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      cancelled = true;
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const handleLoadProgress = useCallback((info: BookLoadProgress) => {
    setLoadProgress((prev) => Math.max(prev, info.progress));
    if (info.item) {
      setCurrentAssetLabel(formatAssetLabel(info.item));
    }
  }, []);

  const handleModelReady = useCallback(() => {
    setLoadProgress(100);
    setIsModelReady(true);
  }, []);

  const handleForceContinue = useCallback(() => {
    setForceContinue(true);
  }, []);

  const handleSelectPage = useCallback(
    (targetPage: PageId) => {
      if (targetPage === activePage) return;
      if (bookPhase === 'flipping') return;

      clearSwapTimer();
      setIsInspecting(false);
      setCornerPeek(null);
      setActivePage(targetPage);

      const targetMeta = portfolioData.pages.find((p) => p.id === targetPage);
      if (targetMeta && typeof window !== 'undefined') {
        window.history.replaceState(null, '', `#${targetMeta.slug}`);
      }

      if (isWebGLFallback || bookPhase === 'closed' || bookPhase === 'opening') {
        setDisplayedPage(targetPage);
        return;
      }

      swapTimerRef.current = setTimeout(() => {
        setDisplayedPage(targetPage);
        swapTimerRef.current = null;
      }, MID_FLIP_SWAP_MS);
    },
    [activePage, bookPhase, clearSwapTimer, isWebGLFallback]
  );

  const handleReplayOpening = useCallback(() => {
    clearSwapTimer();
    setIsInspecting(false);
    setCornerPeek(null);
    setDisplayedPage(activePage);
    setReplayTrigger((prev) => prev + 1);
  }, [activePage, clearSwapTimer]);

  const handleToggleInspect = useCallback(() => {
    if (bookPhase === 'flipping' || isWebGLFallback) return;
    setCornerPeek(null);
    setIsInspecting((prev) => !prev);
  }, [bookPhase, isWebGLFallback]);

  const handleExitInspect = useCallback(() => {
    setIsInspecting(false);
  }, []);

  const handleCycleGraphicsPreset = useCallback(() => {
    const idx = PRESET_CYCLE.indexOf(graphicsProfile.preset);
    const next = PRESET_CYCLE[(idx + 1) % PRESET_CYCLE.length];
    graphicsProfile.setPreset(next);
  }, [graphicsProfile]);

  const handleOpeningComplete = useCallback(() => {
    setBookPhase('open');
  }, []);

  const handlePageTurnComplete = useCallback(() => {
    clearSwapTimer();
    setDisplayedPage(activePage);
    setBookPhase('open');
  }, [activePage, clearSwapTimer]);

  const handlePhaseChange = useCallback((nextPhase: BookPhase) => {
    setBookPhase(nextPhase);
  }, []);

  const handleBoundsChange = useCallback((nextBounds: ProjectedBookBounds) => {
    setBookBounds(nextBounds);
  }, []);

  const handleWebGLFallback = useCallback(() => {
    setIsWebGLFallback(true);
    setIsModelReady(true);
    setIsInspecting(false);
    setBookPhase('open');
  }, []);

  // Keyboard shortcuts: ArrowLeft / ArrowRight to turn pages, Escape to exit Inspect 3D
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (orientation.isPortraitBlocked || !isGateDismissed) return;

      if (event.key === 'Escape' && effectiveIsInspecting) {
        setIsInspecting(false);
        return;
      }

      if (bookPhase !== 'open') return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight' && activePage < 6) {
        handleSelectPage((activePage + 1) as PageId);
      } else if (event.key === 'ArrowLeft' && activePage > 1) {
        handleSelectPage((activePage - 1) as PageId);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activePage,
    bookPhase,
    effectiveIsInspecting,
    handleSelectPage,
    isGateDismissed,
    orientation.isPortraitBlocked,
  ]);

  const activeMeta = useMemo(
    () =>
      portfolioData.pages.find((p) => p.id === activePage) ??
      portfolioData.pages[0],
    [activePage]
  );

  const displayedMeta = useMemo(
    () =>
      portfolioData.pages.find((p) => p.id === displayedPage) ??
      portfolioData.pages[0],
    [displayedPage]
  );

  const { leftPage, rightPage } = useMemo(() => {
    switch (displayedPage) {
      case 1:
        return {
          leftPage: (
            <HeroLeftPage
              data={portfolioData.hero}
              onNavigate={handleSelectPage}
            />
          ),
          rightPage: (
            <HeroRightPage
              data={portfolioData.hero}
              pages={portfolioData.pages}
              onNavigate={handleSelectPage}
            />
          ),
        };
      case 2:
        return {
          leftPage: (
            <AboutLeftPage
              data={portfolioData.about}
              pageMeta={displayedMeta}
            />
          ),
          rightPage: <AboutRightPage data={portfolioData.about} />,
        };
      case 3:
        return {
          leftPage: (
            <SkillsLeftPage
              data={portfolioData.skills}
              pageMeta={displayedMeta}
            />
          ),
          rightPage: <SkillsRightPage data={portfolioData.skills} />,
        };
      case 4:
        return {
          leftPage: (
            <ProjectsLeftPage
              data={portfolioData.projects}
              pageMeta={displayedMeta}
              selectedCategory={projectCategory}
              onSelectCategory={setProjectCategory}
            />
          ),
          rightPage: (
            <ProjectsRightPage
              data={portfolioData.projects}
              selectedCategory={projectCategory}
            />
          ),
        };
      case 5:
        return {
          leftPage: (
            <ExperienceLeftPage
              data={portfolioData.experience}
              pageMeta={displayedMeta}
              filter={experienceFilter}
              onSelectFilter={setExperienceFilter}
            />
          ),
          rightPage: (
            <ExperienceRightPage
              data={portfolioData.experience}
              filter={experienceFilter}
            />
          ),
        };
      case 6:
        return {
          leftPage: (
            <ContactLeftPage
              data={portfolioData.contact}
              pageMeta={displayedMeta}
            />
          ),
          rightPage: <ContactRightPage data={portfolioData.contact} />,
        };
      default:
        return {
          leftPage: (
            <HeroLeftPage
              data={portfolioData.hero}
              onNavigate={handleSelectPage}
            />
          ),
          rightPage: (
            <HeroRightPage
              data={portfolioData.hero}
              pages={portfolioData.pages}
              onNavigate={handleSelectPage}
            />
          ),
        };
    }
  }, [
    displayedMeta,
    displayedPage,
    experienceFilter,
    handleSelectPage,
    projectCategory,
  ]);

  const canShowUI = isGateDismissed && !orientation.isPortraitBlocked;
  const isNavVisible =
    canShowUI &&
    (bookPhase === 'open' || bookPhase === 'flipping') &&
    !effectiveIsInspecting;

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Lightweight Orientation Gate (Portrait Block) & Client-Side 3D Asset Preloader */}
      <OrientationAndLoadGate
        bookTitle={portfolioData.hero.fullName}
        bookSubtitle={portfolioData.hero.editionLabel}
        monogram={portfolioData.hero.monogram}
        hasCheckedOrientation={orientation.hasCheckedOrientation}
        isPortraitBlocked={orientation.isPortraitBlocked}
        onRequestLandscapeLock={orientation.requestLandscapeLock}
        loadProgress={loadProgress}
        currentAssetLabel={currentAssetLabel}
        isModelReady={isModelReady}
        isWebGLFallback={isWebGLFallback}
        isGateDismissed={isGateDismissed}
        onForceContinue={handleForceContinue}
      />

      {/* Persistent Full-Viewport 3D Hardcover STL Book Stage */}
      <BookSceneWrapper
        activePage={activePage}
        paperVariant={activeMeta.paperVariant}
        replayTrigger={replayTrigger}
        canStartIntro={canShowUI}
        pauseRendering={orientation.isPortraitBlocked && isModelReady}
        isInspecting={effectiveIsInspecting}
        onExitInspect={handleExitInspect}
        cornerPeek={cornerPeek}
        graphicsProfile={graphicsProfile}
        onLoadProgress={handleLoadProgress}
        onModelReady={handleModelReady}
        onOpeningComplete={handleOpeningComplete}
        onPageTurnComplete={handlePageTurnComplete}
        onBoundsChange={handleBoundsChange}
        onPhaseChange={handlePhaseChange}
        onWebGLFallback={handleWebGLFallback}
        bookTitle={portfolioData.hero.fullName}
        bookSubtitle={portfolioData.hero.editionLabel}
      />

      {/* Book-Integrated Floating Atelier Controls & Top-Edge Bookmark Tabs */}
      <Navbar
        pages={portfolioData.pages}
        activePage={activePage}
        bookSpineTitle={portfolioData.meta.bookSpineTitle}
        editionYear={portfolioData.meta.editionYear}
        onSelectPage={handleSelectPage}
        onReplayOpening={handleReplayOpening}
        onToggleInspect={handleToggleInspect}
        graphicsPreset={graphicsProfile.preset}
        graphicsTier={graphicsProfile.tier}
        onCycleGraphicsPreset={handleCycleGraphicsPreset}
        bookOuterRect={bookBounds?.bookOuter ?? null}
        isCompactLandscape={orientation.isCompactLandscape}
        visible={isNavVisible}
        isFlipping={bookPhase === 'flipping'}
        isWebGLFallback={isWebGLFallback}
      />

      {/* Interactive Two-Page Spread Projected Directly Inside the Open 3D Book */}
      <main>
        <PageTransitionWrapper
          activePage={activePage}
          displayedPage={displayedPage}
          pages={portfolioData.pages}
          bookSpineTitle={portfolioData.meta.bookSpineTitle}
          colophon={portfolioData.meta.colophon}
          onSelectPage={handleSelectPage}
          onCornerPeekChange={setCornerPeek}
          bounds={bookBounds}
          bookPhase={canShowUI ? bookPhase : 'closed'}
          isWebGLFallback={isWebGLFallback}
          isCompactLandscape={orientation.isCompactLandscape}
          leftPage={leftPage}
          rightPage={rightPage}
        />
      </main>
    </div>
  );
}
