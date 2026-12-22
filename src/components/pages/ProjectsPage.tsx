'use client';

import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { BookPageMeta, ProjectItem, ProjectsData } from '@/types/portfolio';
import { EditorialHeader } from './EditorialHeader';

export interface ProjectsLeftPageProps {
  data: ProjectsData;
  pageMeta: BookPageMeta;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export interface ProjectsRightPageProps {
  data: ProjectsData;
  selectedCategory: string;
}

function ProjectCatalogEntry({ project }: { project: ProjectItem }) {
  return (
    <article className="space-y-1 py-2 first:pt-0.5">
      <div className="flex items-baseline justify-between gap-2 text-[length:var(--bk-meta)] text-ink-muted">
        <span className="shrink-0 font-mono tracking-wider text-bordeaux">
          {project.catalogNumber} · {project.year}
        </span>
        <span className="truncate font-serif italic">{project.category}</span>
      </div>

      <h2 className="font-display text-[length:var(--bk-h2)] font-bold leading-snug text-ink">
        {project.title}
      </h2>

      <p className="font-sans text-[length:var(--bk-body)] leading-snug text-ink-soft">
        {project.summary}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
        <p className="font-mono text-[length:var(--bk-meta)] text-ink-muted">
          {project.techStack.join(' · ')}
        </p>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex shrink-0 items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 border-b border-bordeaux/45 pb-0.5 font-serif italic text-[length:var(--bk-sub)] text-bordeaux transition hover:text-bordeaux-dark"
              >
                Live
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 border-b border-ink/30 pb-0.5 font-serif italic text-[length:var(--bk-sub)] text-ink-soft transition hover:border-bordeaux hover:text-bordeaux"
              >
                Code
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function splitProjects(projects: ProjectItem[], selectedCategory: string) {
  const filtered =
    selectedCategory === 'ALL'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  if (filtered.length <= 1) {
    return { filtered, leftItems: [] as ProjectItem[], rightItems: filtered };
  }
  const mid = Math.ceil(filtered.length / 2);
  return {
    filtered,
    leftItems: filtered.slice(0, mid),
    rightItems: filtered.slice(mid),
  };
}

/**
 * Page 4 (Left / Verso) — Chapter heading, quiet text-link filters & first half of catalog.
 */
export function ProjectsLeftPage({
  data,
  pageMeta,
  selectedCategory,
  onSelectCategory,
}: ProjectsLeftPageProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(data.projects.map((p) => p.category)));
    return ['ALL', ...unique];
  }, [data.projects]);

  const { filtered, leftItems } = useMemo(
    () => splitProjects(data.projects, selectedCategory),
    [data.projects, selectedCategory]
  );

  return (
    <section aria-label={data.sectionTitle} className="space-y-1.5">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.intro}
      />

      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pb-1 text-[length:var(--bk-meta)]">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`whitespace-nowrap border-b pb-0.5 font-sans uppercase tracking-wider transition ${
                isActive
                  ? 'border-bordeaux font-semibold text-bordeaux'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {cat === 'ALL' ? 'Semua' : cat}
            </button>
          );
        })}
      </div>

      {leftItems.length > 0 ? (
        <div className="divide-y divide-ink/12">
          {leftItems.map((project) => (
            <ProjectCatalogEntry key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="py-3 font-serif italic text-[length:var(--bk-body)] text-ink-muted">
          Menampilkan {filtered.length} karya kategori &ldquo;{selectedCategory}&rdquo; di halaman kanan.
        </p>
      )}
    </section>
  );
}

/**
 * Page 4 (Right / Recto) — Remaining catalog entries & subtle closing line.
 */
export function ProjectsRightPage({
  data,
  selectedCategory,
}: ProjectsRightPageProps) {
  const { rightItems } = useMemo(
    () => splitProjects(data.projects, selectedCategory),
    [data.projects, selectedCategory]
  );

  return (
    <section
      aria-label="Selected works continued"
      className="flex h-full flex-col justify-between gap-2"
    >
      <div className="divide-y divide-ink/12">
        {rightItems.map((project) => (
          <ProjectCatalogEntry key={project.id} project={project} />
        ))}
      </div>

      <p className="border-t border-ink/12 pt-1.5 text-center font-serif italic text-[length:var(--bk-meta)] text-ink-muted">
        — Catalogue des Œuvres · 2024–2025 —
      </p>
    </section>
  );
}
