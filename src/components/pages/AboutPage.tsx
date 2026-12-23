'use client';

import React from 'react';
import Image from 'next/image';
import type { AboutData, BookPageMeta } from '@/types/portfolio';
import { EditorialHeader } from './EditorialHeader';

export interface AboutPageProps {
  data: AboutData;
  pageMeta: BookPageMeta;
}

/** Clean 3×4 portrait SVG placeholder rendered when `pasPhoto.imageUrl` is `null`. */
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
      <rect width="300" height="400" fill="#F3EBDD" />
      <rect
        x="14"
        y="14"
        width="272"
        height="372"
        stroke="#856530"
        strokeOpacity="0.42"
        strokeDasharray="3 3"
      />
      <circle cx="150" cy="155" r="84" fill="#E4D4B9" fillOpacity="0.65" />
      <path
        d="M54 388C58 314 94 276 150 276C206 276 242 314 246 388H54Z"
        fill="#35281F"
      />
      <path d="M124 277L150 334L176 277H124Z" fill="#FAF4E8" />
      <path
        d="M114 279L150 344L186 279"
        stroke="#B08A4B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="133" y="232" width="34" height="52" rx="14" fill="#D4BC9A" />
      <ellipse cx="150" cy="166" rx="50" ry="62" fill="#E1CAAA" />
      <path
        d="M100 156C100 116 123 96 154 96C183 96 202 115 201 152C194 134 179 124 156 124C131 124 112 135 100 156Z"
        fill="#221812"
      />
      <path
        d="M128 164C132 161 138 161 142 164"
        stroke="#35281F"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M158 164C162 161 168 161 172 164"
        stroke="#35281F"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M150 166V186C150 189 147 191 144 191"
        stroke="#5C493B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M138 205C145 210 155 210 162 205"
        stroke="#6B2737"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <text
        x="150"
        y="46"
        textAnchor="middle"
        fill="#4B3B2F"
        fontSize="11"
        fontWeight="600"
        letterSpacing="2.8"
        fontFamily="Georgia, serif"
      >
        PORTRAIT · 3×4
      </text>
    </svg>
  );
}

/**
 * Page 2 (Left / Verso) — Chapter heading, 3D mounted Pas Photo & curled sticky note.
 */
export function AboutLeftPage({ data, pageMeta }: AboutPageProps) {
  return (
    <section
      aria-label={data.sectionTitle}
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.headline}
      />

      {/* 3D Mounted Pas Photo with translucent washi tape & vintage photo corners */}
      <figure className="relative mx-auto w-[var(--bk-photo)] pt-2">
        {/* Translucent top washi tape strip */}
        <span
          aria-hidden="true"
          className="washi-tape pointer-events-none absolute left-1/2 top-0 z-20 h-3.5 w-14 -translate-x-1/2 -rotate-2"
        />

        <div className="pas-photo-frame-3d relative rounded-[2px] p-1.5 pb-2">
          {/* Four vintage dark-leatherette triangular photo mounting corners */}
          <span
            aria-hidden="true"
            className="photo-corner-tl pointer-events-none absolute -left-[2px] -top-[2px] z-10 h-3 w-3"
          />
          <span
            aria-hidden="true"
            className="photo-corner-tr pointer-events-none absolute -right-[2px] -top-[2px] z-10 h-3 w-3"
          />
          <span
            aria-hidden="true"
            className="photo-corner-bl pointer-events-none absolute -bottom-[2px] -left-[2px] z-10 h-3 w-3"
          />
          <span
            aria-hidden="true"
            className="photo-corner-br pointer-events-none absolute -bottom-[2px] -right-[2px] z-10 h-3 w-3"
          />

          <div className="relative aspect-[3/4] w-full overflow-hidden border border-ink/15 bg-[#f3ebdd]">
            {data.pasPhoto.imageUrl ? (
              <Image
                src={data.pasPhoto.imageUrl}
                alt={data.pasPhoto.alt}
                fill
                sizes="170px"
                className="object-cover"
              />
            ) : (
              <PasPhotoPlaceholderSvg />
            )}
            {/* Subtle studio matte paper sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-[#1d140e]/10"
            />
          </div>

          <figcaption className="mt-1.5 flex items-center justify-between gap-1 px-0.5 text-[length:var(--bk-meta)]">
            <span className="truncate font-serif font-semibold italic text-[#35271d]">
              {data.pasPhoto.stampText}
            </span>
            <span className="shrink-0 font-mono text-[9.5px] font-medium tracking-tight text-[#5c493b]">
              3×4
            </span>
          </figcaption>
        </div>
      </figure>

      {/* Curled 3D Sticky Note for personal handwritten note */}
      <div className="sticky-note-wrap mx-auto w-[96%] pb-1">
        <blockquote className="sticky-note-3d px-3 py-2 pb-2.5">
          <div className="mb-0.5 flex items-center justify-between gap-2">
            <span className="font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.12em] text-[#6b4f1d]">
              {data.handwrittenNote.title}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-bordeaux/55"
            />
          </div>
          <p className="font-serif text-[length:var(--bk-sub)] font-semibold italic leading-snug text-[#241a13]">
            &ldquo;{data.handwrittenNote.body}&rdquo;
          </p>
          <footer className="mt-1 text-right font-display text-[length:var(--bk-meta)] font-semibold italic text-bordeaux">
            {data.handwrittenNote.signature}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

/**
 * Page 2 (Right / Recto) — Drop-cap bio, elevated archival profile slip & interests.
 */
export function AboutRightPage({ data }: Pick<AboutPageProps, 'data'>) {
  return (
    <section
      aria-label="Biography and background"
      className="flex h-full flex-col justify-between gap-3"
    >
      <div className="space-y-2.5">
        {data.introParagraphs.slice(0, 2).map((paragraph, index) => (
          <p
            key={index}
            className={`font-sans text-[length:var(--bk-body)] leading-relaxed text-[#261c15] ${
              index === 0
                ? 'first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[length:var(--bk-dropcap)] first-letter:font-bold first-letter:leading-[0.84] first-letter:text-bordeaux'
                : ''
            }`}
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Archival Index Slip for Education & Personal Details */}
      <dl className="paper-card-3d divide-y divide-ink/15 rounded-[3px] px-3 py-1.5">
        <div className="flex flex-col gap-0.5 py-2">
          <dt className="font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.1em] text-bordeaux">
            Pendidikan
          </dt>
          <dd className="leading-snug">
            <span className="block font-display text-[length:var(--bk-body)] font-bold text-[#1e1510]">
              {data.education.institution}
            </span>
            <span className="block font-sans text-[length:var(--bk-sub)] font-medium text-[#3a2b20]">
              {data.education.major}
              {data.education.period ? ` · ${data.education.period}` : ''}
            </span>
            {data.education.note && (
              <span className="block font-sans text-[length:var(--bk-meta)] text-[#524033]">
                {data.education.note}
              </span>
            )}
          </dd>
        </div>

        {data.personalDetails.slice(0, 3).map((detail) => (
          <div
            key={detail.label}
            className="flex items-baseline justify-between gap-2.5 py-1.5"
          >
            <dt className="shrink-0 font-sans text-[length:var(--bk-meta)] font-semibold uppercase tracking-[0.08em] text-[#4b3b2f]">
              {detail.label}
            </dt>
            <dd className="truncate text-right font-sans text-[length:var(--bk-sub)] font-semibold leading-snug text-[#1e1510]">
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-ink/15 pt-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-0.5 font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.12em] text-bordeaux">
            Minat
          </span>
          {data.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-[2px] border border-ink/15 bg-[#fbf6ec]/80 px-1.5 py-0.5 font-sans text-[length:var(--bk-meta)] font-medium text-[#2e2219]"
            >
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
