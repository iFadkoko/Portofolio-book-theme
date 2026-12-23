'use client';

import React, { useMemo } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import type {
  BookPageMeta,
  ProjectAccent,
  ProjectItem,
  ProjectsData,
} from '@/types/portfolio';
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

const ACCENT_BORDER_CLASS: Record<ProjectAccent, string> = {
  bordeaux: 'border-l-bordeaux',
  brass: 'border-l-brass-dark',
  sage: 'border-l-sage-dark',
  espresso: 'border-l-espresso',
};

function ProjectCatalogEntry({ project }: { project: ProjectItem }) {
  const accentBorder = ACCENT_BORDER_CLASS[project.accent] ?? 'border-l-bordeaux';

  return (
    <article
      className={`paper-card-3d paper-card-3d-hover space-y-1.5 rounded-[3px] border-l-[3px] ${accentBorder} px-3 py-2.5`}
    >
      <div className="flex items-baseline justify-between gap-2 text-[length:var(--bk-meta)]">
        <span className="shrink-0 font-mono font-semibold tracking-wider text-bordeaux">
          {project.catalogNumber} · {project.year}
        </span>
        <span className="truncate font-serif font-semibold italic text-[#4b3b2f]">
          {project.category}
        </span>
      </div>

      <h2 className="font-display text-[length:var(--bk-h2)] font-bold leading-snug text-[#1e1510]">
        {project.title}
      </h2>

      <p className="font-sans text-[length:var(--bk-body)] leading-relaxed text-[#2e2219]">
        {project.summary}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div className="flex flex-wrap items-center gap-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-[2px] border border-ink/15 bg-parchment-200/70 px-1.5 py-[1px] font-mono text-[10px] font-medium text-[#35271d]"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex shrink-0 items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 border-b border-bordeaux/55 pb-0.5 font-sans text-[length:var(--bk-meta)] font-semibold text-bordeaux transition hover:text-bordeaux-dark"
              >
                Live
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 border-b border-ink/40 pb-0.5 font-sans text-[length:var(--bk-meta)] font-semibold text-[#2e2219] transition hover:border-bordeaux hover:text-bordeaux"
              >
                Code
                <ArrowUpRight className="h-3 w-3" />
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
 * Page 4 (Left / Verso) — Chapter heading, prominent tactile "My Repo" CTA, category filters & first half of catalog.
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
    <section aria-label={data.sectionTitle} className="space-y-2">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.intro}
      />

      {/* Prominent tactile editorial "My Repo" CTA directly beneath intro */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-0.5">
        <a
          href="https://ifadrepo.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="tactile-btn-bordeaux group inline-flex items-center gap-1.5 rounded-[3px] px-3 py-1.5 font-sans text-[length:var(--bk-sub)] font-semibold tracking-wide"
        >
          <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-[#f3dfb6]" />
          <span>My Repo</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#f3dfb6] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>

        <span className="truncate font-mono text-[length:var(--bk-meta)] font-medium text-[#4b3b2f]">
          ifadrepo.netlify.app
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 pb-0.5 text-[length:var(--bk-meta)]">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`whitespace-nowrap rounded-[2px] border px-2 py-0.5 font-sans font-semibold uppercase tracking-wider transition ${
                isActive
                  ? 'border-bordeaux/70 bg-bordeaux/10 text-bordeaux'
                  : 'border-transparent text-[#4b3b2f] hover:border-ink/20 hover:text-[#1e1510]'
              }`}
            >
              {cat === 'ALL' ? 'Semua' : cat}
            </button>
          );
        })}
      </div>

      {leftItems.length > 0 ? (
        <div className="space-y-2">
          {leftItems.map((project) => (
            <ProjectCatalogEntry key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="paper-card-3d rounded-[3px] px-3 py-2.5">
          <p className="font-serif text-[length:var(--bk-body)] font-medium italic text-[#35271d]">
            Menampilkan {filtered.length} karya kategori &ldquo;{selectedCategory}&rdquo; di halaman kanan.
          </p>
        </div>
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
      className="flex h-full flex-col justify-between gap-2.5"
    >
      <div className="space-y-2">
        {rightItems.map((project) => (
          <ProjectCatalogEntry key={project.id} project={project} />
        ))}
      </div>

      <p className="border-t border-ink/15 pt-2 text-center font-serif text-[length:var(--bk-meta)] font-semibold italic text-[#4b3b2f]">
        — Catalogue des Œuvres · 2025–2026 —
      </p>
    </section>
  );
}
