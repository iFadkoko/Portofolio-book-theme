'use client';

import React from 'react';
import Image from 'next/image';
import { GraduationCap, Heart, Sparkles } from 'lucide-react';
import type { AboutData, BookPageMeta } from '@/types/portfolio';
import { EditorialHeader } from './EditorialHeader';

export interface AboutPageProps {
  data: AboutData;
  pageMeta: BookPageMeta;
}

/**
 * Clean Editorial SVG Pas Photo Placeholder (3×4 Portrait Ratio)
 * Rendered automatically when `about.pasPhoto.imageUrl` is `null`.
 */
function PasPhotoPlaceholderSvg() {
  return (
    <svg
      viewBox="0 0 300 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label="Editorial portrait placeholder"
    >
      <rect width="300" height="400" fill="#F4EDE0" />
      <rect
        x="12"
        y="12"
        width="276"
        height="376"
        stroke="#B08A4B"
        strokeOpacity="0.45"
        strokeDasharray="3 3"
      />
      <circle cx="150" cy="155" r="88" fill="#EADEC9" fillOpacity="0.7" />
      <circle
        cx="150"
        cy="155"
        r="96"
        stroke="#6B2737"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <path
        d="M52 388C56 314 94 276 150 276C206 276 244 314 248 388H52Z"
        fill="#3D2F26"
      />
      <path d="M124 277L150 334L176 277H124Z" fill="#FAF6EE" />
      <path
        d="M114 279L150 344L186 279"
        stroke="#B08A4B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="133" y="232" width="34" height="52" rx="14" fill="#D8C2A3" />
      <ellipse cx="150" cy="166" rx="50" ry="62" fill="#E4CFB2" />
      <path
        d="M100 156C100 116 123 96 154 96C183 96 202 115 201 152C194 134 179 124 156 124C131 124 112 135 100 156Z"
        fill="#241B15"
      />
      <path
        d="M128 164C132 161 138 161 142 164"
        stroke="#3D2F26"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M158 164C162 161 168 161 172 164"
        stroke="#3D2F26"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M150 166V186C150 189 147 191 144 191"
        stroke="#665344"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M138 205C145 210 155 210 162 205"
        stroke="#6B2737"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="150"
        y="46"
        textAnchor="middle"
        fill="#665344"
        fontSize="10"
        letterSpacing="3"
        fontFamily="Georgia, serif"
      >
        PORTRAIT · 3×4
      </text>
    </svg>
  );
}

/**
 * Page 2 (Left / Verso) — Chapter masthead, 3×4 archival Pas Photo mount & ripped paper note.
 */
export function AboutLeftPage({ data, pageMeta }: AboutPageProps) {
  return (
    <section aria-label={data.sectionTitle} className="space-y-5">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.headline}
        rightBadge={data.pasPhoto.archiveCode}
      />

      {/* Archival 3×4 Pas Photo Mount */}
      <div className="relative mx-auto max-w-[230px] rounded-sm border border-ink/20 bg-parchment-50 p-3 shadow-polaroid">
        <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-ink-muted">
          <span>{data.pasPhoto.archiveCode}</span>
          <span>3×4 CM</span>
        </div>

        <div className="relative border border-ink/15 bg-parchment-100 p-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-0.5 -top-0.5 z-10 h-3 w-3 border-l-[2.5px] border-t-[2.5px] border-espresso"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-0.5 -top-0.5 z-10 h-3 w-3 border-r-[2.5px] border-t-[2.5px] border-espresso"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -left-0.5 z-10 h-3 w-3 border-b-[2.5px] border-l-[2.5px] border-espresso"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -right-0.5 z-10 h-3 w-3 border-b-[2.5px] border-r-[2.5px] border-espresso"
          />

          <div className="relative aspect-[3/4] w-full overflow-hidden bg-parchment-100">
            {data.pasPhoto.imageUrl ? (
              <Image
                src={data.pasPhoto.imageUrl}
                alt={data.pasPhoto.alt}
                fill
                sizes="230px"
                className="object-cover"
              />
            ) : (
              <PasPhotoPlaceholderSvg />
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="font-serif italic text-xs leading-tight text-ink">
              {data.pasPhoto.caption}
            </p>
            {!data.pasPhoto.imageUrl && (
              <p className="mt-0.5 font-sans text-[9px] text-ink-faint">
                Set <code className="text-bordeaux">pasPhoto.imageUrl</code>
              </p>
            )}
          </div>
          <span className="-rotate-6 shrink-0 rounded-sm border border-bordeaux/60 px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-widest text-bordeaux">
            {data.pasPhoto.stampText}
          </span>
        </div>
      </div>

      {/* Tactile Ripped Paper Note (card-ripped-paper-note.webp) */}
      <div className="relative mx-auto max-w-[290px] -rotate-1 transition-transform duration-300 hover:rotate-0">
        <div className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-sm px-7 pb-6 pt-9">
          <Image
            src={data.rippedNoteAssetPath}
            alt="Taped ripped paper note"
            fill
            sizes="300px"
            className="pointer-events-none select-none object-cover scale-x-[1.95] scale-y-[1.2] mix-blend-multiply"
          />
          <div className="relative z-10 space-y-1.5">
            <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-bordeaux">
              {data.handwrittenNote.title}
            </p>
            <p className="font-serif italic text-xs leading-relaxed text-ink xl:text-sm">
              &ldquo;{data.handwrittenNote.body}&rdquo;
            </p>
          </div>
          <p className="relative z-10 mt-2 text-right font-display text-xs font-semibold italic text-bordeaux">
            {data.handwrittenNote.signature}
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Page 2 (Right / Recto) — Narrative biography, personal details, education & interests.
 */
export function AboutRightPage({ data }: Pick<AboutPageProps, 'data'>) {
  return (
    <section aria-label="Biography and background" className="space-y-4">
      {/* Narrative paragraphs with literary drop-cap */}
      <div className="space-y-3 rounded-sm border border-ink/15 bg-parchment-50/75 p-4 shadow-sm">
        {data.introParagraphs.map((paragraph, index) => (
          <p
            key={index}
            className={`font-sans text-xs leading-relaxed text-ink-soft xl:text-[13px] ${
              index === 0
                ? 'first-letter:float-left first-letter:mr-2.5 first-letter:font-display first-letter:text-4xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-bordeaux'
                : ''
            }`}
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Personal Index Card Details */}
      <div className="rounded-sm border border-ink/15 bg-parchment-50/80 p-4">
        <h2 className="mb-3 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-bordeaux">
          <Sparkles className="h-3 w-3 text-brass-dark" />
          Fiche Personnelle · Biodata Ringkas
        </h2>
        <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {data.personalDetails.map((detail) => (
            <div
              key={detail.label}
              className="border-b border-dashed border-ink/15 pb-1.5"
            >
              <dt className="font-sans text-[10px] uppercase tracking-wider text-ink-muted">
                {detail.label}
              </dt>
              <dd className="mt-0.5 font-serif text-sm font-semibold text-ink">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Education Block */}
      <div className="rounded-sm border border-ink/15 bg-parchment-50/80 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-bordeaux/10 text-bordeaux">
              <GraduationCap className="h-3.5 w-3.5" />
            </span>
            <div>
              <span className="block font-sans text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                Pendidikan · Formation
              </span>
              <h3 className="font-display text-sm font-semibold text-ink">
                {data.education.institution}
              </h3>
            </div>
          </div>

          <span className="rounded-sm border border-brass/40 bg-parchment-100 px-2 py-0.5 font-mono text-[10px] text-ink-soft">
            {data.education.period}
          </span>
        </div>

        <p className="mt-2 font-serif text-sm font-medium text-bordeaux">
          {data.education.major}
        </p>
        {data.education.note && (
          <p className="mt-1 font-sans text-[11px] text-ink-muted">
            {data.education.note}
          </p>
        )}
      </div>

      {/* Interests & Inspirations */}
      <div className="space-y-2">
        <h3 className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
          <Heart className="h-3 w-3 text-bordeaux" />
          Inspirasi &amp; Minat Harian
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {data.interests.map((interest) => (
            <span
              key={interest}
              className="inline-flex items-center rounded-sm border border-ink/15 bg-parchment-50/90 px-2.5 py-1 font-serif italic text-xs text-ink shadow-sm"
            >
              <span className="mr-1 text-brass">✦</span>
              {interest}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Composite export kept for convenience. */
export function AboutPage({ data, pageMeta }: AboutPageProps) {
  return (
    <div className="space-y-6">
      <AboutLeftPage data={data} pageMeta={pageMeta} />
      <AboutRightPage data={data} />
    </div>
  );
}
