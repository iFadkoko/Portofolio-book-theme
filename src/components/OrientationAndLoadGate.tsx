'use client';

import React, { useEffect, useState } from 'react';
import { Check, Loader2, Maximize2, RotateCw, Smartphone } from 'lucide-react';

export interface OrientationAndLoadGateProps {
  bookTitle: string;
  bookSubtitle: string;
  monogram: string;
  hasCheckedOrientation: boolean;
  isPortraitBlocked: boolean;
  onRequestLandscapeLock: () => Promise<'locked' | 'unsupported'>;
  loadProgress: number;
  currentAssetLabel: string;
  isModelReady: boolean;
  isWebGLFallback: boolean;
  isGateDismissed: boolean;
  onForceContinue: () => void;
}

/**
 * Pure React/CSS Orientation Gate & Client-Side 3D Asset Preloader
 * ---------------------------------------------------------------------------
 * Intentionally imports NO Three.js / R3F modules so it renders instantly on
 * Frame 1 before 3D chunks and `.stl` models finish downloading on the client.
 */
export function OrientationAndLoadGate({
  bookTitle,
  bookSubtitle,
  monogram,
  hasCheckedOrientation,
  isPortraitBlocked,
  onRequestLandscapeLock,
  loadProgress,
  currentAssetLabel,
  isModelReady,
  isWebGLFallback,
  isGateDismissed,
  onForceContinue,
}: OrientationAndLoadGateProps) {
  const [lockMessage, setLockMessage] = useState<string | null>(null);
  const [showSlowFallback, setShowSlowFallback] = useState(false);

  const shouldShowGate = isPortraitBlocked || !isGateDismissed;
  const clampedProgress = isModelReady || isWebGLFallback
    ? 100
    : Math.max(0, Math.min(100, Math.round(loadProgress)));

  const canShowSlowFallback =
    showSlowFallback &&
    !isPortraitBlocked &&
    !isModelReady &&
    !isWebGLFallback &&
    !isGateDismissed;

  // Offer a gentle bypass if a slow/offline network stalls model download > 12s
  useEffect(() => {
    if (isPortraitBlocked || isModelReady || isWebGLFallback || isGateDismissed) {
      return;
    }

    const timer = setTimeout(() => {
      setShowSlowFallback(true);
    }, 12000);

    return () => clearTimeout(timer);
  }, [isPortraitBlocked, isModelReady, isWebGLFallback, isGateDismissed]);

  const handleLockClick = async () => {
    setLockMessage(null);
    const result = await onRequestLandscapeLock();
    if (result === 'unsupported') {
      setLockMessage(
        'Jika tidak otomatis berputar, aktifkan rotasi layar lalu miringkan HP Anda ke posisi landscape.'
      );
    }
  };

  return (
    <div
      role={isPortraitBlocked ? 'alertdialog' : 'status'}
      aria-live="polite"
      aria-hidden={!shouldShowGate}
      className={`fixed inset-0 z-50 flex items-center justify-center p-5 transition-opacity duration-500 ease-out ${
        shouldShowGate
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Candlelit atelier espresso backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(56,33,22,0.97)_0%,_rgba(22,13,9,0.99)_62%,_rgba(12,7,5,1)_100%)]" />

      {/* Subtle gold inner vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-md border border-[#d4aa5a]/15"
      />

      {isPortraitBlocked ? (
        /* ==================================================================
         * PORTRAIT BLOCK GATE (Smartphones must rotate to Landscape)
         * ================================================================ */
        <div className="relative z-10 flex w-full max-w-sm flex-col items-center rounded-md border border-[#d4aa5a]/35 bg-[#1b120d]/90 px-6 py-7 text-center shadow-2xl shadow-black/60 backdrop-blur-md">
          {/* Animated Rotating Phone SVG */}
          <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-[#d4aa5a]/30 bg-[#2b1c14]/75">
            <div className="phone-rotate-anim relative flex items-center justify-center">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-14 w-14 text-[#e2be74]"
                aria-hidden="true"
              >
                <rect
                  x="19"
                  y="7"
                  width="26"
                  height="50"
                  rx="4.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  fill="rgba(78,29,41,0.55)"
                />
                <rect
                  x="22.5"
                  y="14"
                  width="19"
                  height="34"
                  rx="1.5"
                  fill="rgba(250,246,238,0.12)"
                  stroke="rgba(250,246,238,0.3)"
                  strokeWidth="1"
                />
                <circle cx="32" cy="52" r="1.8" fill="currentColor" />
                <line
                  x1="28"
                  y1="10.5"
                  x2="36"
                  y2="10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 font-serif text-[11px] uppercase tracking-[0.28em] text-[#d4aa5a]">
            <RotateCw className="h-3.5 w-3.5" />
            Orientasi Diperlukan
          </span>

          <h2 className="mt-2 font-display text-2xl font-bold tracking-wide text-[#faf6ee]">
            Gunakan Mode Landscape
          </h2>

          <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#eadec9]/80">
            Portofolio buku 3D ini dirancang khusus untuk layar horizontal agar
            kedua halaman buku dan interaksi 3D terasa nyaman. Mohon miringkan
            HP Anda ke posisi <strong>landscape</strong> untuk membuka website.
          </p>

          {/* Status & Background Preload Checklist */}
          <div className="mt-5 w-full space-y-2 rounded-sm border border-[#d4aa5a]/20 bg-[#140d09]/80 p-3 text-left text-[11px]">
            <div className="flex items-center justify-between gap-2 text-[#eadec9]/85">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-[#d4aa5a]" />
                Orientasi Layar
              </span>
              <span className="rounded-sm bg-[#6b2737]/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#faf6ee]">
                Portrait
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 text-[#eadec9]/75">
              <span className="inline-flex items-center gap-1.5">
                {isModelReady || isWebGLFallback ? (
                  <Check className="h-3.5 w-3.5 text-[#8ea889]" />
                ) : (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#d4aa5a]" />
                )}
                Aset 3D Client
              </span>
              <span className="font-mono text-[10px] text-[#e2be74]">
                {isModelReady || isWebGLFallback
                  ? '✓ Siap'
                  : `${clampedProgress}%`}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLockClick}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4aa5a]/70 bg-[#521e2b] px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#faf6ee] shadow-lg transition hover:bg-[#6b2737]"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#e2be74]" />
            Putar &amp; Layar Penuh
          </button>

          {lockMessage && (
            <p className="mt-3 font-serif italic text-[11px] leading-snug text-[#eadec9]/70">
              {lockMessage}
            </p>
          )}
        </div>
      ) : (
        /* ==================================================================
         * CLIENT-SIDE ORIENTATION CHECK & 3D ASSET PRELOADER
         * ================================================================ */
        <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-md border border-[#d4aa5a]/30 bg-[#1b120d]/90 px-7 py-8 text-center shadow-2xl shadow-black/60 backdrop-blur-md">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d4aa5a]/70 bg-[#4e1d29]/85 shadow-md ring-4 ring-[#d4aa5a]/10">
            <span className="font-display text-xl font-bold tracking-wider text-[#faf6ee]">
              {monogram}
            </span>
          </div>

          <p className="mt-4 font-serif text-[11px] uppercase tracking-[0.3em] text-[#d4aa5a]">
            {bookSubtitle}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-wide text-[#faf6ee] sm:text-3xl">
            {bookTitle}
          </h2>

          {/* Verification Rows */}
          <div className="mt-6 w-full space-y-3 rounded-sm border border-[#d4aa5a]/20 bg-[#140d09]/80 p-4 text-left">
            {/* Row 1: Orientation Check */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-2 text-[#eadec9]/85">
                {hasCheckedOrientation ? (
                  <Check className="h-3.5 w-3.5 text-[#8ea889]" />
                ) : (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#d4aa5a]" />
                )}
                Orientasi Layar
              </span>
              <span
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  hasCheckedOrientation ? 'text-[#8ea889]' : 'text-[#d4aa5a]'
                }`}
              >
                {hasCheckedOrientation
                  ? '✓ Mode Landscape Siap'
                  : 'Memeriksa…'}
              </span>
            </div>

            <div className="h-px w-full bg-[#d4aa5a]/15" />

            {/* Row 2: Client-Side 3D Model & Texture Preload */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 text-[#eadec9]/85">
                  {isModelReady || isWebGLFallback ? (
                    <Check className="h-3.5 w-3.5 text-[#8ea889]" />
                  ) : (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#d4aa5a]" />
                  )}
                  Model 3D &amp; Tekstur
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#e2be74]">
                  {clampedProgress}%
                </span>
              </div>

              {/* Smooth antique-gold progress bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#2e1f17]">
                <div
                  style={{ width: `${clampedProgress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#856530] via-[#d4aa5a] to-[#f0d394] transition-[width] duration-300 ease-out"
                />
              </div>

              <p className="truncate font-serif italic text-[11px] text-[#eadec9]/65">
                {isWebGLFallback
                  ? 'Mode pembacaan tanpa WebGL siap dibuka…'
                  : isModelReady
                    ? '✓ Semua Model 3D Siap — Membuka Buku…'
                    : currentAssetLabel
                      ? `Memuat di perangkat Anda: ${currentAssetLabel}`
                      : 'Menyiapkan aset 3D di browser (client-side)…'}
              </p>
            </div>
          </div>

          <p className="mt-4 font-sans text-[10px] uppercase tracking-[0.18em] text-[#eadec9]/45">
            100% Client-Side Render · Zero Server Load
          </p>

          {canShowSlowFallback && (
            <button
              type="button"
              onClick={onForceContinue}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d4aa5a]/50 bg-[#2b1c14] px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-[#faf6ee] transition hover:bg-[#4e1d29]"
            >
              Masuk Sekarang
            </button>
          )}
        </div>
      )}
    </div>
  );
}
