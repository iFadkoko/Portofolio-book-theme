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

function ExperienceEntry({ item }: { item: ExperienceItem }) {
  return (
    <article className="space-y-1 py-2 first:pt-0.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[length:var(--bk-meta)] text-ink-muted">
        <span className="font-serif italic text-bordeaux">{item.typeLabel}</span>
        <span className="font-mono tracking-wider">{item.period}</span>
      </div>

      <div>
        <h2 className="font-display text-[length:var(--bk-h2)] font-bold leading-snug text-ink">
          {item.role}
        </h2>
        <p className="font-serif text-[length:var(--bk-sub)] text-ink-soft">
          {item.company}{' '}
          <span className="text-ink-muted">· {item.location}</span>
        </p>
      </div>

      <p className="font-sans text-[length:var(--bk-body)] leading-snug text-ink-soft">
        {item.summary}
      </p>

      <ul className="space-y-0.5">
        {item.responsibilities.slice(0, 2).map((task) => (
          <li
            key={task}
            className="flex items-start gap-1.5 font-sans text-[length:var(--bk-sub)] leading-snug text-ink-soft"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bordeaux/70" />
            <span>{task}</span>
          </li>
        ))}
      </ul>

      {item.achievements[0] && (
        <p className="font-serif italic text-[length:var(--bk-sub)] text-ink">
          &ldquo;{item.achievements[0]}&rdquo;
        </p>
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
 * Page 5 (Left / Verso) — Chapter heading, quiet text filter & first timeline entry.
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

  return (
    <section aria-label={data.sectionTitle} className="space-y-1.5">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.intro}
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pb-1 text-[length:var(--bk-meta)]">
        {(
          [
            { key: 'all', label: 'Semua' },
            { key: 'organization', label: 'Bootcamp' },
            { key: 'freelance', label: 'Mandiri' },
          ] as const
        ).map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelectFilter(tab.key)}
              className={`whitespace-nowrap border-b pb-0.5 font-sans uppercase tracking-wider transition ${
                active
                  ? 'border-bordeaux font-semibold text-bordeaux'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {leftItems.length > 0 ? (
        <div className="divide-y divide-ink/12">
          {leftItems.map((item) => (
            <ExperienceEntry key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="py-3 font-serif italic text-[length:var(--bk-body)] text-ink-muted">
          Menampilkan {filtered.length} catatan kategori &ldquo;{filter.toUpperCase()}&rdquo; di halaman kanan.
        </p>
      )}
    </section>
  );
}

/**
 * Page 5 (Right / Recto) — Remaining experience entries separated by delicate ink rules.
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
      className="divide-y divide-ink/12"
    >
      {rightItems.map((item) => (
        <ExperienceEntry key={item.id} item={item} />
      ))}
    </section>
  );
}
