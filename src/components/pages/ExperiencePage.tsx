'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import { Award, Briefcase, Calendar, MapPin } from 'lucide-react';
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

function ExperienceDossierCard({
  item,
  indexLabel,
}: {
  item: ExperienceItem;
  indexLabel: string;
}) {
  const isPkl = item.type === 'pkl';

  return (
    <article className="relative pl-9">
      {/* Timeline Wax/Brass Node */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-parchment-50 font-mono text-[9px] font-bold text-parchment-50 shadow-sm ${
          isPkl ? 'bg-bordeaux' : 'bg-sage-dark'
        }`}
      >
        {indexLabel}
      </span>

      <div className="paper-cream space-y-3 rounded-sm border border-ink/20 p-4 shadow-note">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-ink/15 pb-2.5">
          <span
            className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-wider ${
              isPkl
                ? 'border-bordeaux/40 bg-bordeaux/10 text-bordeaux'
                : 'border-sage/45 bg-sage/15 text-sage-dark'
            }`}
          >
            {item.typeLabel}
          </span>

          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-soft">
            <Calendar className="h-3 w-3 text-bordeaux" />
            {item.period}
          </span>
        </div>

        <div>
          <h2 className="font-display text-base font-bold leading-snug text-ink xl:text-lg">
            {item.role}
          </h2>
          <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1.5">
            <p className="font-serif text-sm font-semibold text-bordeaux">
              {item.company}
            </p>
            <span className="inline-flex items-center gap-1 font-sans text-[10px] text-ink-muted">
              <MapPin className="h-3 w-3 text-brass-dark" />
              {item.location}
            </span>
          </div>
          <p className="font-serif italic text-[11px] text-ink-muted">
            {item.duration}
          </p>
        </div>

        <p className="font-sans text-[11px] leading-relaxed text-ink-soft">
          {item.summary}
        </p>

        <div className="space-y-1.5">
          <h3 className="font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Tanggung Jawab Utama
          </h3>
          <ul className="space-y-1">
            {item.responsibilities.map((task) => (
              <li
                key={task}
                className="flex items-start gap-2 font-sans text-[11px] leading-snug text-ink-soft"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bordeaux/75" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        {item.achievements.length > 0 && (
          <div className="space-y-1 rounded-sm border border-brass/45 bg-parchment-100/80 p-3">
            <h4 className="flex items-center gap-1 font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-espresso">
              <Award className="h-3 w-3 text-bordeaux" />
              Capaian &amp; Dampak
            </h4>
            <ul className="space-y-0.5">
              {item.achievements.map((win) => (
                <li key={win} className="font-serif italic text-xs text-ink">
                  &ldquo;{win}&rdquo;
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {item.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-sm border border-ink/15 bg-parchment-50 px-2 py-0.5 font-mono text-[10px] text-ink-soft"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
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
 * Page 5 (Left / Verso) — Header, archival Manila folder banner, filters & first timeline card.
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
    <section aria-label={data.sectionTitle} className="space-y-4">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.intro}
        rightBadge="Dossier"
      />

      {/* Archival Manila Folder Banner (resume-manila-folder.webp) */}
      <div className="paper-cream flex flex-col items-center gap-3 rounded-sm border border-ink/20 p-3.5 shadow-note sm:flex-row">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-sm bg-parchment-50/70">
          <Image
            src={data.folderAssetPath}
            alt="Manila archive folder containing PKL and part-time records"
            fill
            sizes="120px"
            className="object-contain scale-125 mix-blend-multiply"
          />
        </div>

        <div className="min-w-0 space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-sm border border-brass/50 bg-parchment-100 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-espresso">
            <Briefcase className="h-3 w-3 text-bordeaux" />
            {data.folderLabel}
          </div>

          <div className="flex flex-wrap justify-center gap-1.5 sm:justify-start">
            {(
              [
                { key: 'all', label: `Semua (${data.items.length})` },
                { key: 'pkl', label: 'PKL' },
                { key: 'part-time', label: 'Part-Time' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onSelectFilter(tab.key)}
                  className={`rounded-sm border px-2.5 py-1 font-sans text-[10px] uppercase tracking-wider transition ${
                    active
                      ? 'border-bordeaux bg-bordeaux text-parchment-50 shadow-sm'
                      : 'border-ink/20 bg-parchment-50 text-ink-soft hover:border-bordeaux/45'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* First timeline item (when > 1) or summary note */}
      {leftItems.length > 0 ? (
        <div className="relative before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-[1.5px] before:bg-ink/25">
          {leftItems.map((item, idx) => (
            <ExperienceDossierCard
              key={item.id}
              item={item}
              indexLabel={`0${idx + 1}`}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-sm border border-dashed border-ink/25 bg-parchment-50/75 p-4 text-center">
          <p className="font-serif italic text-sm text-bordeaux">
            Menampilkan {filtered.length} arsip kategori &ldquo;{filter.toUpperCase()}&rdquo;
          </p>
          <p className="mt-1 font-sans text-[11px] text-ink-muted">
            Catatan lengkap tersedia pada lembar sebelah kanan.
          </p>
        </div>
      )}
    </section>
  );
}

/**
 * Page 5 (Right / Recto) — Remaining chronological dossier timeline cards.
 */
export function ExperienceRightPage({
  data,
  filter,
}: ExperienceRightPageProps) {
  const { leftItems, rightItems } = useMemo(
    () => splitExperience(data.items, filter),
    [data.items, filter]
  );

  const startOffset = leftItems.length;

  return (
    <section aria-label="Experience timeline continued" className="space-y-4">
      <div className="relative space-y-4 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-[1.5px] before:bg-ink/25">
        {rightItems.map((item, idx) => (
          <ExperienceDossierCard
            key={item.id}
            item={item}
            indexLabel={`0${startOffset + idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
