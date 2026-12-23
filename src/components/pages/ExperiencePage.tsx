'use client';

import React, { useMemo } from 'react';
import type {
  BookPageMeta,
  ExperienceData,
  ExperienceItem,
  ExperienceType,
} from '@/types/portfolio';
import { EditorialHeader } from './EditorialHeader';

export interface ExperienceLeftPageProps {
  data: ExperienceData;
  pageMeta: BookPageMeta;
  filter: 'all' | ExperienceType;
  onSelectFilter: (filter: 'all' | ExperienceType) => void;
}

export interface ExperienceRightPageProps {
  data: ExperienceData;
  filter: 'all' | ExperienceType;
}

const EXPERIENCE_TABS = [
  { key: 'all', label: 'Semua' },
  { key: 'pkl', label: 'PKL' },
  { key: 'part-time', label: 'Part-Time' },
] as const;

function getFilterDisplayLabel(filter: 'all' | ExperienceType): string {
  switch (filter) {
    case 'pkl':
      return 'PKL';
    case 'part-time':
      return 'Part-Time';
    case 'freelance':
      return 'Freelance';
    case 'organization':
      return 'Organisasi';
    default:
      return 'Semua';
  }
}

/**
 * Realistic metallic antique-brass SVG paperclip with layered specular gradient
 * and warm contact drop shadow, straddling the top edge of an archival dossier sheet.
 */
function MetallicPaperclipSvg({ gradId }: { gradId: string }) {
  return (
    <svg
      width="24"
      height="46"
      viewBox="0 0 24 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 right-3.5 z-20 -rotate-[8deg] drop-shadow-[1.5px_3px_2px_rgba(29,20,14,0.34)]"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="4"
          y1="2"
          x2="20"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E6CE97" />
          <stop offset="22%" stopColor="#FAF0D2" />
          <stop offset="48%" stopColor="#9A7638" />
          <stop offset="74%" stopColor="#E9D39D" />
          <stop offset="100%" stopColor="#6D5122" />
        </linearGradient>
      </defs>

      {/* Outer & inner metallic wire loop */}
      <path
        d="M8.5 31V11.5C8.5 7.4 11.4 4.5 15 4.5C18.6 4.5 21 7.4 21 11.5V33.5C21 39 17 43 12 43C7 43 3 39 3 33.5V14"
        stroke={`url(#${gradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crisp top specular wire gleam */}
      <path
        d="M8.5 29V11.5C8.5 7.9 11.1 5.1 14.5 5"
        stroke="#FFFBF0"
        strokeOpacity="0.65"
        strokeWidth="0.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExperienceDossierCard({ item }: { item: ExperienceItem }) {
  const showDuration =
    Boolean(item.duration) &&
    item.duration.trim().toLowerCase() !== item.typeLabel.trim().toLowerCase() &&
    !item.period.toLowerCase().includes(item.duration.trim().toLowerCase());

  return (
    <article className="paper-dossier-3d relative mt-3.5 space-y-2 rounded-[3px] px-3.5 py-3">
      {/* Realistic metallic paperclip holding the dossier card onto the kraft book page */}
      <MetallicPaperclipSvg gradId={`clip-${item.id}`} />

      {/* Top metadata row: archival rubber-stamp type badge + period/duration */}
      <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
        <span className="ink-stamp inline-flex items-center rounded-[2px] px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-bordeaux">
          {item.typeLabel}
        </span>

        <span className="font-mono text-[length:var(--bk-meta)] font-semibold tracking-tight text-[#4b3b2f]">
          {item.period}
          {showDuration ? ` · ${item.duration}` : ''}
        </span>
      </div>

      {/* Role & Company */}
      <div className="border-b border-ink/15 pb-1.5">
        <h2 className="font-display text-[length:var(--bk-h2)] font-bold leading-snug text-[#1e1510]">
          {item.role}
        </h2>
        <p className="mt-0.5 font-sans text-[length:var(--bk-sub)] font-semibold text-[#35271d]">
          {item.company}
          {item.location ? (
            <span className="font-normal text-[#524033]"> · {item.location}</span>
          ) : null}
        </p>
      </div>

      {/* Summary */}
      <p className="font-sans text-[length:var(--bk-body)] leading-relaxed text-[#261c15]">
        {item.summary}
      </p>

      {/* Responsibilities — render ALL items without truncation */}
      {item.responsibilities.length > 0 && (
        <ul className="space-y-1">
          {item.responsibilities.map((task) => (
            <li
              key={task}
              className="flex items-start gap-2 font-sans text-[length:var(--bk-sub)] leading-relaxed text-[#2e2219]"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-bordeaux"
              />
              <span>{task}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Optional achievement highlight */}
      {item.achievements[0] && (
        <p className="border-l-2 border-brass/70 pl-2 font-serif text-[length:var(--bk-sub)] font-semibold italic leading-snug text-[#241a13]">
          &ldquo;{item.achievements[0]}&rdquo;
        </p>
      )}

      {/* Tools tags */}
      {item.tools.length > 0 && (
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {item.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-[2px] border border-ink/15 bg-parchment-200/65 px-1.5 py-[1px] font-mono text-[10px] font-medium text-[#35271d]"
            >
              {tool}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

function splitExperience(
  items: ExperienceItem[],
  filter: 'all' | ExperienceType
) {
  const filtered =
    filter === 'all' ? items : items.filter((item) => item.type === filter);

  if (filtered.length <= 1) {
    return {
      filtered,
      leftItems: [] as ExperienceItem[],
      rightItems: filtered,
    };
  }
  return {
    filtered,
    leftItems: filtered.slice(0, 1),
    rightItems: filtered.slice(1),
  };
}

/**
 * Page 5 (Left / Verso) — Chapter heading, PKL / Part-Time filter tabs & first dossier card.
 */
export function ExperienceLeftPage({
  data,
  pageMeta,
  filter,
  onSelectFilter,
}: ExperienceLeftPageProps) {
  const { filtered, leftItems } = useMemo(
    () => splitExperience(data.items, filter),
    [data.items, filter]
  );

  const activeLabel = getFilterDisplayLabel(filter);

  return (
    <section aria-label={data.sectionTitle} className="space-y-2">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.intro}
      />

      {/* Filter Tabs: Semua / PKL / Part-Time */}
      <div
        role="tablist"
        aria-label="Filter pengalaman"
        className="flex flex-wrap items-center gap-1.5 pb-0.5 text-[length:var(--bk-meta)]"
      >
        {EXPERIENCE_TABS.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectFilter(tab.key)}
              className={`whitespace-nowrap rounded-[2px] border px-2.5 py-0.5 font-sans font-semibold uppercase tracking-wider transition ${
                active
                  ? 'border-bordeaux/70 bg-bordeaux/10 text-bordeaux shadow-[0_1px_2px_rgba(29,20,14,0.1)]'
                  : 'border-ink/15 bg-[#fbf6ec]/55 text-[#3d2e23] hover:border-ink/30 hover:text-[#1e1510]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {leftItems.length > 0 ? (
        <div className="space-y-3">
          {leftItems.map((item) => (
            <ExperienceDossierCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="paper-card-3d mt-2 rounded-[3px] px-3.5 py-3">
          <p className="font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.12em] text-bordeaux">
            {data.folderLabel}
          </p>
          <p className="mt-1 font-serif text-[length:var(--bk-body)] font-medium italic leading-relaxed text-[#2e2219]">
            Menampilkan {filtered.length} catatan pengalaman{' '}
            <strong className="font-semibold not-italic text-[#1e1510]">
              {activeLabel}
            </strong>{' '}
            di halaman kanan.
          </p>
        </div>
      )}
    </section>
  );
}

/**
 * Page 5 (Right / Recto) — Remaining experience dossier cards & subtle archive colophon.
 */
export function ExperienceRightPage({
  data,
  filter,
}: ExperienceRightPageProps) {
  const { rightItems } = useMemo(
    () => splitExperience(data.items, filter),
    [data.items, filter]
  );

  return (
    <section
      aria-label="Experience timeline continued"
      className="flex h-full flex-col justify-between gap-3"
    >
      <div className="space-y-3">
        {rightItems.map((item) => (
          <ExperienceDossierCard key={item.id} item={item} />
        ))}
      </div>

      <p className="border-t border-ink/15 pt-2 text-center font-serif text-[length:var(--bk-meta)] font-semibold italic text-[#4b3b2f]">
        — {data.folderLabel} —
      </p>
    </section>
  );
}
