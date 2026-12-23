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
    <div className="paper-card-3d space-y-2 rounded-[3px] px-3 py-2.5">
      <div className="flex items-baseline justify-between gap-2 border-b border-ink/15 pb-1.5">
        <h2 className="font-display text-[length:var(--bk-h2)] font-bold leading-tight text-[#1e1510]">
          {category.title}
        </h2>
        <span className="shrink-0 font-serif text-[length:var(--bk-meta)] font-semibold italic text-bordeaux">
          {category.frenchLabel}
        </span>
      </div>

      <ul className="space-y-2">
        {category.skills.map((skill) => (
          <li key={skill.name} className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate font-sans text-[length:var(--bk-body)] font-semibold text-[#1e1510]">
                {skill.name}
              </span>
              <span className="shrink-0 font-sans text-[length:var(--bk-meta)] font-semibold text-[#5a1f2d]">
                {skill.level}
              </span>
            </div>

            <div className="h-[4.5px] w-full overflow-hidden rounded-full bg-ink/15 shadow-inner">
              <div
                style={{ width: `${skill.proficiency}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#5a1f2d] to-[#823346]"
              />
            </div>

            {skill.note && (
              <p className="font-sans text-[length:var(--bk-meta)] leading-snug text-[#4b3b2f]">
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
 * Page 3 (Left / Verso) — Chapter heading, primary skills index card & soft skills line.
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

      <div className="flex flex-wrap items-center gap-1.5 border-t border-ink/15 pt-2">
        <span className="mr-0.5 font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.12em] text-bordeaux">
          Cara Kerja
        </span>
        {data.softSkills.map((item) => (
          <span
            key={item}
            className="rounded-[2px] border border-ink/15 bg-[#fbf6ec]/85 px-1.5 py-0.5 font-sans text-[length:var(--bk-meta)] font-medium text-[#2e2219]"
          >
            {item}
          </span>
        ))}
      </div>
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
      <div className="space-y-2.5">
        {secondaryCategories.map((category) => (
          <SkillGroupList key={category.id} category={category} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-ink/15 pt-2">
        <span className="mr-0.5 font-sans text-[length:var(--bk-meta)] font-bold uppercase tracking-[0.12em] text-sage-dark">
          En Cours
        </span>
        {data.currentlyExploring.map((topic) => (
          <span
            key={topic}
            className="rounded-[2px] border border-sage/25 bg-[#f5f7f1]/85 px-1.5 py-0.5 font-sans text-[length:var(--bk-meta)] font-medium text-[#2f3d2d]"
          >
            {topic}
          </span>
        ))}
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
