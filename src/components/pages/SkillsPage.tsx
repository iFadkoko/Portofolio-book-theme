'use client';

import React from 'react';
import type { BookPageMeta, SkillCategory, SkillsData } from '@/types/portfolio';
import { EditorialHeader } from './EditorialHeader';

export interface SkillsPageProps {
  data: SkillsData;
  pageMeta: BookPageMeta;
}

function SkillGroupList({ category }: { category: SkillCategory }) {
  return (
    <div className="space-y-1.5">
      <div className="border-b border-ink/12 pb-1">
        <span className="font-serif italic text-[length:var(--bk-meta)] text-bordeaux">
          {category.frenchLabel}
        </span>
        <h2 className="font-display text-[length:var(--bk-h2)] font-bold leading-tight text-ink">
          {category.title}
        </h2>
      </div>

      <ul className="space-y-2">
        {category.skills.map((skill) => (
          <li key={skill.name} className="space-y-0.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate font-sans text-[length:var(--bk-body)] font-semibold text-ink">
                {skill.name}
              </span>
              <span className="shrink-0 font-serif italic text-[length:var(--bk-meta)] text-ink-muted">
                {skill.level}
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-ink/12">
              <div
                style={{ width: `${skill.proficiency}%` }}
                className="h-full bg-bordeaux/80"
              />
            </div>

            {skill.note && (
              <p className="font-sans text-[length:var(--bk-meta)] leading-tight text-ink-muted">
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
 * Page 3 (Left / Verso) — Chapter heading, primary skills group & soft skills line.
 */
export function SkillsLeftPage({ data, pageMeta }: SkillsPageProps) {
  const primaryCategory = data.categories[0];

  return (
    <section
      aria-label={data.sectionTitle}
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div>
        <EditorialHeader
          numeral={pageMeta.numeral}
          frenchSubtitle={data.frenchSubtitle}
          title={data.sectionTitle}
          description={data.intro}
        />

        {primaryCategory && <SkillGroupList category={primaryCategory} />}
      </div>

      <p className="border-t border-ink/12 pt-1.5 font-serif italic text-[length:var(--bk-sub)] leading-snug text-ink-muted">
        <span className="mr-1 font-sans text-[length:var(--bk-meta)] not-italic uppercase tracking-[0.12em] text-bordeaux">
          Cara Kerja
        </span>
        {data.softSkills.join(' · ')}
      </p>
    </section>
  );
}

/**
 * Page 3 (Right / Recto) — Secondary skill groups & exploration footnote.
 */
export function SkillsRightPage({ data }: Pick<SkillsPageProps, 'data'>) {
  const secondaryCategories = data.categories.slice(1);

  return (
    <section
      aria-label="Additional skills"
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="space-y-3">
        {secondaryCategories.map((category) => (
          <SkillGroupList key={category.id} category={category} />
        ))}
      </div>

      <p className="border-t border-ink/12 pt-1.5 font-serif italic text-[length:var(--bk-sub)] leading-snug text-ink-muted">
        <span className="mr-1 font-sans text-[length:var(--bk-meta)] not-italic uppercase tracking-[0.12em] text-sage-dark">
          En Cours
        </span>
        {data.currentlyExploring.join(' · ')}
      </p>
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
