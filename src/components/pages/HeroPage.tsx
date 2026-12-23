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
      className="flex h-full flex-col justify-between gap-3"
    >
      <div className="flex items-center justify-between gap-2 border-b border-ink/15 pb-1.5 text-[length:var(--bk-meta)] text-[#4b3b2f]">
        <span className="truncate font-serif font-semibold italic text-bordeaux">
          {data.editionLabel}
        </span>
        <span className="shrink-0 whitespace-nowrap font-sans font-medium uppercase tracking-[0.07em]">
          {data.location}
        </span>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-bordeaux/55 bg-gradient-to-br from-[#fcf7ec] to-[#eedec2] font-display text-[length:var(--bk-sub)] font-bold text-bordeaux shadow-[0_1px_2px_rgba(29,20,14,0.18),0_4px_8px_-2px_rgba(29,20,14,0.14),inset_0_1px_0_rgba(255,255,255,0.85)]">
            {data.monogram}
          </span>
          <p className="font-serif text-[length:var(--bk-body)] font-semibold italic text-bordeaux">
            {data.greeting}
          </p>
        </div>

        <div className="space-y-1">
          <h1 className="font-display text-[length:var(--bk-hero)] font-bold leading-[1.08] tracking-tight text-[#1e1510]">
            {data.fullName}
          </h1>
          <p className="font-serif text-[length:var(--bk-body)] font-semibold italic leading-snug text-bordeaux">
            {data.roleTitle}
          </p>
        </div>

        <p className="font-sans text-[length:var(--bk-body)] leading-relaxed text-[#2e2219]">
          {data.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-1">
          <button
            type="button"
            onClick={() => onNavigate(data.ctaPrimary.targetPage)}
            className="tactile-btn-bordeaux group inline-flex items-center gap-1.5 whitespace-nowrap rounded-[3px] px-3 py-1.5 font-sans text-[length:var(--bk-meta)] font-semibold uppercase tracking-[0.08em]"
          >
            <span>{data.ctaPrimary.label}</span>
            <ArrowRight className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(data.ctaSecondary.targetPage)}
            className="whitespace-nowrap border-b border-ink/45 pb-0.5 font-serif text-[length:var(--bk-body)] font-semibold italic text-[#1e1510] transition hover:border-bordeaux hover:text-bordeaux"
          >
            {data.ctaSecondary.label}
          </button>
        </div>
      </div>

      <div className="paper-card-3d grid grid-cols-3 divide-x divide-ink/15 rounded-[3px] px-1 py-2 text-center">
        {data.stats.map((stat) => (
          <div key={stat.label} className="px-1.5 leading-tight">
            <strong className="block font-display text-[length:var(--bk-h2)] font-bold text-[#1e1510]">
              {stat.value}
            </strong>
            <span className="mt-0.5 block line-clamp-1 font-sans text-[length:var(--bk-meta)] font-medium text-[#4b3b2f]">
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
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="space-y-2">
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

        <blockquote className="paper-card-3d rounded-r-[3px] border-l-[3px] border-l-bordeaux px-3 py-2">
          <p className="font-serif text-[length:var(--bk-body)] font-medium italic leading-relaxed text-[#1e1510]">
            &ldquo;{data.quote}&rdquo;
          </p>
        </blockquote>
      </div>

      <div>
        <div className="mb-1.5 flex items-center gap-2">
          <h2 className="font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.16em] text-bordeaux">
            Daftar Isi
          </h2>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-brass/50 to-transparent"
          />
        </div>

        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {subsequentChapters.map((chapter) => (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onNavigate(chapter.id)}
                className="group flex w-full items-center justify-between gap-2 rounded-[2px] px-1 py-1.5 text-left transition hover:bg-parchment-200/45 hover:text-bordeaux"
              >
                <div className="flex min-w-0 items-baseline gap-2">
                  <span className="w-5 shrink-0 font-serif text-[length:var(--bk-sub)] font-bold italic text-bordeaux">
                    {chapter.numeral}.
                  </span>
                  <span className="truncate font-display text-[length:var(--bk-body)] font-bold text-[#1e1510] transition-colors group-hover:text-bordeaux">
                    {chapter.title}
                  </span>
                </div>
                <ArrowRight className="h-3 w-3 shrink-0 text-[#5c493b] transition-transform group-hover:translate-x-0.5 group-hover:text-bordeaux" />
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
