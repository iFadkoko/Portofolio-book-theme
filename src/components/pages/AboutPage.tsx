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
      <rect width="300" height="400" fill="#F4EDE0" fillOpacity="0.5" />
      <rect
        x="14"
        y="14"
        width="272"
        height="372"
        stroke="#856530"
        strokeOpacity="0.38"
        strokeDasharray="3 3"
      />
      <circle cx="150" cy="155" r="84" fill="#E6D7BE" fillOpacity="0.55" />
      <path
        d="M54 388C58 314 94 276 150 276C206 276 242 314 246 388H54Z"
        fill="#3D2F26"
      />
      <path d="M124 277L150 334L176 277H124Z" fill="#FAF4E8" />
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
 * Page 2 (Left / Verso) — Chapter heading, responsive 3×4 Pas Photo & italic note.
 */
export function AboutLeftPage({ data, pageMeta }: AboutPageProps) {
  return (
    <section
      aria-label={data.sectionTitle}
      className="flex h-full flex-col justify-between gap-2"
    >
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.headline}
      />

      <figure className="mx-auto w-[var(--bk-photo)]">
        <div className="relative border border-ink/20 p-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-0.5 -top-0.5 h-2 w-2 border-l-2 border-t-2 border-espresso"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-0.5 -top-0.5 h-2 w-2 border-r-2 border-t-2 border-espresso"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -left-0.5 h-2 w-2 border-b-2 border-l-2 border-espresso"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -right-0.5 h-2 w-2 border-b-2 border-r-2 border-espresso"
          />

          <div className="relative aspect-[3/4] w-full overflow-hidden">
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
          </div>
        </div>

        <figcaption className="mt-1 flex items-center justify-between gap-1 text-[length:var(--bk-meta)] text-ink-muted">
          <span className="truncate font-serif italic">{data.pasPhoto.stampText}</span>
        </figcaption>
      </figure>

      <blockquote className="mx-auto border-t border-ink/12 pt-1.5 text-center">
        <p className="font-serif italic text-[length:var(--bk-sub)] leading-snug text-ink-soft">
          &ldquo;{data.handwrittenNote.body}&rdquo;
        </p>
        <footer className="mt-0.5 font-display text-[length:var(--bk-meta)] italic text-bordeaux">
          {data.handwrittenNote.signature}
        </footer>
      </blockquote>
    </section>
  );
}

/**
 * Page 2 (Right / Recto) — Drop-cap bio, concise profile details & interests.
 */
export function AboutRightPage({ data }: Pick<AboutPageProps, 'data'>) {
  return (
    <section
      aria-label="Biography and background"
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="space-y-2">
        {data.introParagraphs.slice(0, 2).map((paragraph, index) => (
          <p
            key={index}
            className={`font-sans text-[length:var(--bk-body)] leading-snug text-ink-soft ${
              index === 0
                ? 'first-letter:float-left first-letter:mr-1.5 first-letter:font-display first-letter:text-[length:var(--bk-dropcap)] first-letter:font-bold first-letter:leading-[0.86] first-letter:text-bordeaux'
                : ''
            }`}
          >
            {paragraph}
          </p>
        ))}
      </div>

      <dl className="divide-y divide-ink/12 border-y border-ink/12">
        <div className="flex flex-col gap-0.5 py-1.5">
          <dt className="font-sans text-[length:var(--bk-meta)] uppercase tracking-[0.1em] text-ink-muted">
            Pendidikan
          </dt>
          <dd className="leading-tight">
            <span className="block font-serif text-[length:var(--bk-body)] font-semibold text-ink">
              {data.education.institution}
            </span>
            <span className="font-sans text-[length:var(--bk-meta)] text-bordeaux">
              {data.education.major} · {data.education.period}
            </span>
          </dd>
        </div>

        {data.personalDetails.slice(0, 3).map((detail) => (
          <div
            key={detail.label}
            className="flex items-baseline justify-between gap-2 py-1"
          >
            <dt className="shrink-0 font-sans text-[length:var(--bk-meta)] uppercase tracking-[0.08em] text-ink-muted">
              {detail.label}
            </dt>
            <dd className="truncate text-right font-serif text-[length:var(--bk-sub)] font-semibold leading-tight text-ink">
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="font-serif italic text-[length:var(--bk-sub)] leading-snug text-ink-muted">
        <span className="mr-1 font-sans text-[length:var(--bk-meta)] not-italic uppercase tracking-[0.12em] text-bordeaux">
          Minat
        </span>
        {data.interests.join(' · ')}
      </p>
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
