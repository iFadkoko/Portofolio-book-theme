'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, MapPin, Sparkles, BookOpen } from 'lucide-react';
import type { BookPageMeta, HeroData, PageId } from '@/types/portfolio';

export interface HeroLeftPageProps {
  data: HeroData;
  onNavigate: (page: PageId) => void;
}

export interface HeroRightPageProps {
  data: HeroData;
  pages: BookPageMeta[];
  onNavigate: (page: PageId) => void;
}

/**
 * Page 1 (Left / Verso) — Editorial title page masthead, role, tagline, CTAs & stats.
 */
export function HeroLeftPage({ data, onNavigate }: HeroLeftPageProps) {
  return (
    <section aria-label="Cover and Prelude" className="flex h-full flex-col justify-between gap-5">
      {/* Top Edition Metadata Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-sage" />
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
            {data.availabilityBadge}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-wider text-ink-muted">
          <MapPin className="h-3 w-3 text-bordeaux" />
          {data.location}
        </span>
      </div>

      {/* Center Monogram, Name, Role & Tagline */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brass/70 bg-parchment-50 shadow-sm ring-4 ring-brass/10">
            <span className="font-display text-base font-bold tracking-wider text-bordeaux">
              {data.monogram}
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-serif italic text-base text-bordeaux xl:text-lg">
              {data.greeting}
            </p>
            <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-ink-muted">
              {data.editionLabel}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink xl:text-[2.6rem]">
            {data.fullName}
          </h1>
          <p className="font-serif italic text-lg leading-snug text-bordeaux-light xl:text-xl">
            {data.roleTitle}
          </p>
        </div>

        <p className="font-sans text-xs leading-relaxed text-ink-soft xl:text-sm">
          {data.tagline}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onNavigate(data.ctaPrimary.targetPage)}
            className="group inline-flex items-center gap-2 rounded-sm bg-bordeaux px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-parchment-50 shadow-sm transition hover:bg-bordeaux-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-bordeaux"
          >
            <span>{data.ctaPrimary.label}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(data.ctaSecondary.targetPage)}
            className="inline-flex items-center gap-1.5 rounded-sm border border-ink/25 bg-parchment-50/90 px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition hover:border-bordeaux/50 hover:bg-parchment-100"
          >
            <BookOpen className="h-3.5 w-3.5 text-bordeaux" />
            <span>{data.ctaSecondary.label}</span>
          </button>
        </div>
      </div>

      {/* Bottom Editorial Stats Strip */}
      <div className="grid grid-cols-3 gap-3 border-t border-ink/15 pt-4">
        {data.stats.map((stat) => (
          <div key={stat.label} className="space-y-0.5">
            <p className="font-display text-xl font-bold text-ink xl:text-2xl">
              {stat.value}
            </p>
            <p className="font-sans text-[10px] leading-tight uppercase tracking-wider text-ink-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Page 1 (Right / Recto) — Archival studio desk plate & interactive Table des Matières.
 */
export function HeroRightPage({ data, pages, onNavigate }: HeroRightPageProps) {
  const subsequentChapters = pages.filter((p) => p.id > 1);

  return (
    <section aria-label="Studio plate and Table of Contents" className="space-y-4">
      {/* Archival Studio Desk Plate (hero-desk-book-stack.webp) */}
      <div className="relative rounded-sm border border-ink/20 bg-parchment-50 p-2.5 shadow-polaroid">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-brass"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-brass"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-brass"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-brass"
        />

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-ink/10 bg-parchment-50">
          <Image
            src={data.deskIllustrationPath}
            alt="Editorial desk with linen book stack, open journal, and brass fountain pen"
            fill
            sizes="(max-width: 768px) 95vw, 40vw"
            className="object-cover object-right mix-blend-multiply"
            priority
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-parchment-100/85 via-transparent to-transparent"
          />

          {/* Epigraph quote tucked into lower-left desk space */}
          <div className="absolute bottom-2 left-2 right-12 rounded-sm border border-ink/15 bg-parchment-50/92 p-2.5 shadow-sm backdrop-blur-[2px]">
            <p className="font-serif italic text-[11px] leading-snug text-ink xl:text-xs">
              &ldquo;{data.quote}&rdquo;
            </p>
            <p className="mt-1 font-sans text-[9px] uppercase tracking-[0.16em] text-bordeaux">
              — {data.quoteAuthor}
            </p>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between px-1 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
          <span>Fig. 01 · Bureau &amp; Carnets</span>
          <span className="inline-flex items-center gap-1 text-brass-dark">
            <Sparkles className="h-2.5 w-2.5" />
            Atelier Edition
          </span>
        </div>
      </div>

      {/* Table des Matières */}
      <div className="rounded-sm border border-ink/15 bg-parchment-50/75 p-3.5">
        <div className="mb-2.5 flex items-baseline justify-between gap-2">
          <div>
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-bordeaux">
              Sommaire du Volume
            </span>
            <h2 className="font-display text-base font-semibold text-ink">
              Table des Matières
            </h2>
          </div>
          <span className="font-serif italic text-[11px] text-ink-muted">
            Turn to a chapter
          </span>
        </div>

        <div className="space-y-1.5">
          {subsequentChapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onNavigate(chapter.id)}
              className="group flex w-full items-center justify-between gap-3 rounded-sm border border-ink/12 bg-parchment-50/90 px-3 py-2 text-left transition hover:border-bordeaux/45 hover:bg-parchment-100/80"
            >
              <div className="flex min-w-0 items-baseline gap-2.5">
                <span className="w-6 shrink-0 font-serif italic text-xs font-semibold text-bordeaux">
                  {chapter.numeral}.
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-ink group-hover:text-bordeaux xl:text-sm">
                    {chapter.title}
                  </p>
                  <p className="truncate text-[10px] text-ink-muted">
                    {chapter.subtitle}
                  </p>
                </div>
              </div>
              <ArrowRight className="h-3 w-3 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-bordeaux" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Composite export kept for convenience. */
export function HeroPage({
  data,
  pages,
  onNavigate,
}: HeroRightPageProps) {
  return (
    <div className="space-y-6">
      <HeroLeftPage data={data} onNavigate={onNavigate} />
      <HeroRightPage data={data} pages={pages} onNavigate={onNavigate} />
    </div>
  );
}
