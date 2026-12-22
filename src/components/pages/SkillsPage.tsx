'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, CheckCircle2, Layers } from 'lucide-react';
import type {
  BookPageMeta,
  SkillCategory,
  SkillLevel,
  SkillsData,
} from '@/types/portfolio';
import { EditorialHeader } from './EditorialHeader';

export interface SkillsPageProps {
  data: SkillsData;
  pageMeta: BookPageMeta;
}

const LEVEL_BADGE_STYLES: Record<SkillLevel, string> = {
  Core: 'border-bordeaux/40 bg-bordeaux/10 text-bordeaux',
  Proficient: 'border-brass/50 bg-brass/15 text-espresso',
  Familiar: 'border-sage/45 bg-sage/15 text-sage-dark',
};

const LEVEL_BAR_STYLES: Record<SkillLevel, string> = {
  Core: 'bg-bordeaux',
  Proficient: 'bg-brass-dark',
  Familiar: 'bg-sage',
};

function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <div className="paper-cream rounded-sm border border-ink/20 p-4 shadow-note">
      <div className="mb-3 border-b border-ink/15 pb-2.5">
        <span className="font-serif italic text-[11px] text-bordeaux">
          {category.frenchLabel}
        </span>
        <h2 className="mt-0.5 font-display text-base font-bold text-ink xl:text-lg">
          {category.title}
        </h2>
        <p className="mt-1 font-sans text-[11px] leading-snug text-ink-muted">
          {category.description}
        </p>
      </div>

      <ul className="space-y-3">
        {category.skills.map((skill) => (
          <li key={skill.name} className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-xs font-semibold text-ink">
                {skill.name}
              </span>
              <span
                className={`shrink-0 rounded-sm border px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider ${
                  LEVEL_BADGE_STYLES[skill.level]
                }`}
              >
                {skill.level}
              </span>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-parchment-200/90">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${skill.proficiency}%` }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-full ${LEVEL_BAR_STYLES[skill.level]}`}
              />
            </div>

            {skill.note && (
              <p className="font-serif italic text-[11px] text-ink-muted">
                {skill.note}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Page 3 (Left / Verso) — Header, proficiency tier legend, first category & soft skills.
 */
export function SkillsLeftPage({ data, pageMeta }: SkillsPageProps) {
  const primaryCategory = data.categories[0];

  return (
    <section aria-label={data.sectionTitle} className="space-y-4">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.intro}
        rightBadge="Répertoire"
      />

      {/* Tier Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-ink/15 bg-parchment-50/85 px-3 py-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
          <Layers className="h-3 w-3 text-bordeaux" />
          Tingkat
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {(['Core', 'Proficient', 'Familiar'] as SkillLevel[]).map((tier) => (
            <span
              key={tier}
              className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 text-[9px] font-medium ${LEVEL_BADGE_STYLES[tier]}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${LEVEL_BAR_STYLES[tier]}`}
              />
              {tier}
            </span>
          ))}
        </div>
      </div>

      {primaryCategory && <SkillCategoryCard category={primaryCategory} />}

      {/* Soft Skills */}
      <div className="rounded-sm border border-ink/15 bg-parchment-50/85 p-3.5">
        <h3 className="mb-2.5 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-bordeaux">
          <CheckCircle2 className="h-3 w-3" />
          Cara Kerja &amp; Soft Skills
        </h3>
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {data.softSkills.map((item) => (
            <div
              key={item}
              className="flex items-center gap-1.5 rounded-sm border border-ink/10 bg-parchment-50 px-2.5 py-1.5 text-[11px] text-ink-soft"
            >
              <span className="font-bold text-brass">◆</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Page 3 (Right / Recto) — Remaining skill categories & currently exploring lab notes.
 */
export function SkillsRightPage({ data }: Pick<SkillsPageProps, 'data'>) {
  const secondaryCategories = data.categories.slice(1);

  return (
    <section aria-label="Additional skills and explorations" className="space-y-4">
      {secondaryCategories.map((category) => (
        <SkillCategoryCard key={category.id} category={category} />
      ))}

      {/* Currently Exploring */}
      <div className="rounded-sm border border-ink/15 bg-parchment-50/85 p-4">
        <h3 className="mb-2 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-sage-dark">
          <Compass className="h-3 w-3 text-sage" />
          Sedang Dieksplorasi · En Cours
        </h3>
        <p className="mb-2.5 font-serif italic text-xs text-ink-muted">
          Topik eksperimen &amp; catatan belajar di luar jam kerja utama:
        </p>
        <ul className="space-y-1.5">
          {data.currentlyExploring.map((topic) => (
            <li
              key={topic}
              className="flex items-center justify-between rounded-sm border border-dashed border-sage/40 bg-sage/5 px-3 py-1.5 text-[11px] font-medium text-ink"
            >
              <span>{topic}</span>
              <span className="font-serif italic text-[10px] text-sage-dark">
                Lab Note
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Composite export kept for convenience. */
export function SkillsPage({ data, pageMeta }: SkillsPageProps) {
  return (
    <div className="space-y-6">
      <SkillsLeftPage data={data} pageMeta={pageMeta} />
      <SkillsRightPage data={data} />
    </div>
  );
}
