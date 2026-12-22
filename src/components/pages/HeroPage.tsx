'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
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
 * Page 1 (Left / Verso) — Title page driven by `--bk-*` responsive typography tokens.
 */
export function HeroLeftPage({ data, onNavigate }: HeroLeftPageProps) {
  return (
    <section
      aria-label="Cover and Prelude"
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-ink/12 pb-1.5 text-[length:var(--bk-meta)] text-ink-muted">
        <span className="truncate font-serif italic text-bordeaux">
          {data.editionLabel}
        </span>
        <span className="shrink-0 whitespace-nowrap font-sans uppercase tracking-[0.08em]">
          {data.location}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bordeaux/50 font-display text-[length:var(--bk-sub)] font-bold text-bordeaux">
            {data.monogram}
          </span>
          <p className="font-serif italic text-[length:var(--bk-sub)] text-bordeaux">
            {data.greeting}
          </p>
        </div>

        <div className="space-y-0.5">
          <h1 className="font-display text-[length:var(--bk-hero)] font-bold leading-[1.08] tracking-tight text-ink">
            {data.fullName}
          </h1>
          <p className="font-serif italic text-[length:var(--bk-sub)] leading-snug text-bordeaux/90">
            {data.roleTitle}
          </p>
        </div>

        <p className="font-sans text-[length:var(--bk-body)] leading-snug text-ink-soft">
          {data.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1">
          <button
            type="button"
            onClick={() => onNavigate(data.ctaPrimary.targetPage)}
            className="group inline-flex items-center gap-1 whitespace-nowrap rounded-sm bg-bordeaux px-2.5 py-1.5 text-[length:var(--bk-meta)] font-medium uppercase tracking-[0.08em] text-parchment-50 transition hover:bg-bordeaux-dark"
          >
            <span>Explore Works</span>
            <ArrowRight className="h-2.5 w-2.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(data.ctaSecondary.targetPage)}
            className="whitespace-nowrap border-b border-ink/35 pb-0.5 font-serif italic text-[length:var(--bk-sub)] text-ink transition hover:border-bordeaux hover:text-bordeaux"
          >
            {data.ctaSecondary.label}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-t border-ink/12 pt-2 text-ink-soft">
        {data.stats.map((stat) => (
          <div key={stat.label} className="leading-tight">
            <strong className="block font-display text-[length:var(--bk-sub)] font-bold text-ink">
              {stat.value}
            </strong>
            <span className="line-clamp-1 font-sans text-[length:var(--bk-meta)] text-ink-muted">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Page 1 (Right / Recto) — Feathered studio illustration, epigraph & Contents list.
 */
export function HeroRightPage({ data, pages, onNavigate }: HeroRightPageProps) {
  const subsequentChapters = pages.filter((p) => p.id > 1);

  return (
    <section
      aria-label="Illustration and Table of Contents"
      className="flex h-full flex-col justify-between gap-2"
    >
      <div className="space-y-1.5">
        <div className="relative aspect-[16/8] w-full overflow-hidden">
          <Image
            src={data.deskIllustrationPath}
            alt="Editorial desk with linen book stack and brass fountain pen"
            fill
            sizes="420px"
            className="book-img-feather object-cover object-right"
            priority
          />
        </div>

        <blockquote className="border-l-2 border-bordeaux/35 pl-2">
          <p className="font-serif italic text-[length:var(--bk-sub)] leading-snug text-ink">
            &ldquo;{data.quote}&rdquo;
          </p>
        </blockquote>
      </div>

      <div>
        <h2 className="mb-1 font-sans text-[length:var(--bk-meta)] font-semibold uppercase tracking-[0.16em] text-bordeaux">
          Contents
        </h2>

        <ul className="divide-y divide-ink/12 border-y border-ink/12">
          {subsequentChapters.map((chapter) => (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onNavigate(chapter.id)}
                className="group flex w-full items-center justify-between gap-2 py-1 text-left transition hover:text-bordeaux"
              >
                <div className="flex min-w-0 items-baseline gap-1.5">
                  <span className="w-4 shrink-0 font-serif italic text-[length:var(--bk-meta)] font-semibold text-bordeaux">
                    {chapter.numeral}.
                  </span>
                  <span className="truncate font-display text-[length:var(--bk-body)] font-semibold text-ink transition-colors group-hover:text-bordeaux">
                    {chapter.title}
                  </span>
                </div>
                <ArrowRight className="h-2.5 w-2.5 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-bordeaux" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Composite export kept for convenience. */
export function HeroPage({ data, pages, onNavigate }: HeroRightPageProps) {
  return (
    <div className="space-y-6">
      <HeroLeftPage data={data} onNavigate={onNavigate} />
      <HeroRightPage data={data} pages={pages} onNavigate={onNavigate} />
    </div>
  );
}
