'use client';

import React, { useMemo } from 'react';
import { ArrowUpRight, Code2, Star } from 'lucide-react';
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

const ACCENT_STYLES: Record<
  ProjectAccent,
  { bar: string; badge: string; borderHover: string }
> = {
  bordeaux: {
    bar: 'bg-bordeaux',
    badge: 'border-bordeaux/35 bg-bordeaux/10 text-bordeaux',
    borderHover: 'hover:border-bordeaux/45',
  },
  brass: {
    bar: 'bg-brass-dark',
    badge: 'border-brass/45 bg-brass/15 text-espresso',
    borderHover: 'hover:border-brass-dark/50',
  },
  sage: {
    bar: 'bg-sage',
    badge: 'border-sage/45 bg-sage/15 text-sage-dark',
    borderHover: 'hover:border-sage/50',
  },
  espresso: {
    bar: 'bg-espresso',
    badge: 'border-espresso/35 bg-espresso/10 text-espresso',
    borderHover: 'hover:border-espresso/45',
  },
};

function ProjectCatalogCard({ project }: { project: ProjectItem }) {
  const accent = ACCENT_STYLES[project.accent] ?? ACCENT_STYLES.bordeaux;

  return (
    <article
      className={`group relative overflow-hidden rounded-sm border border-ink/20 paper-cream shadow-note transition hover:shadow-md ${accent.borderHover}`}
    >
      <div className={`h-1.5 w-full ${accent.bar}`} />

      <div className="space-y-2.5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${accent.badge}`}
            >
              {project.catalogNumber}
            </span>
            <span className="font-sans text-[10px] uppercase tracking-wider text-ink-muted">
              {project.category} · {project.year}
            </span>
          </div>

          {project.featured && (
            <span className="inline-flex items-center gap-1 font-serif italic text-[11px] text-bordeaux">
              <Star className="h-3 w-3 fill-brass text-brass-dark" />
              Pilihan
            </span>
          )}
        </div>

        <div>
          <h2 className="font-display text-base font-bold leading-snug text-ink transition-colors group-hover:text-bordeaux xl:text-lg">
            {project.title}
          </h2>
          <p className="font-serif italic text-xs text-ink-muted">
            {project.subtitle}
          </p>
          <p className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-brass-dark">
            Peran: {project.role}
          </p>
        </div>

        <p className="font-sans text-[11px] leading-relaxed text-ink-soft xl:text-xs">
          {project.summary}
        </p>

        {project.highlights.length > 0 && (
          <ul className="space-y-1 border-t border-dashed border-ink/15 pt-2.5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-1.5 font-sans text-[11px] leading-snug text-ink-soft"
              >
                <span className="mt-0.5 text-[9px] text-bordeaux">✦</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-2.5 border-t border-ink/15 bg-parchment-100/65 px-4 py-3">
        <div className="flex flex-wrap gap-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-ink/15 bg-parchment-50 px-2 py-0.5 font-mono text-[10px] text-ink-soft"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm bg-bordeaux px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wider text-parchment-50 transition hover:bg-bordeaux-dark"
              >
                <span>Live Preview</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm border border-ink/25 bg-parchment-50 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wider text-ink transition hover:border-bordeaux/50 hover:text-bordeaux"
              >
                <Code2 className="h-3 w-3 text-bordeaux" />
                <span>Source Code</span>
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
 * Page 4 (Left / Verso) — Header, category filters & first half of catalog cards.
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
    <section aria-label={data.sectionTitle} className="space-y-4">
      <EditorialHeader
        numeral={pageMeta.numeral}
        frenchSubtitle={data.frenchSubtitle}
        title={data.sectionTitle}
        description={data.intro}
        rightBadge={`0${data.projects.length} Œuvres`}
      />

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`rounded-sm border px-2.5 py-1 font-sans text-[10px] uppercase tracking-wider transition ${
                isActive
                  ? 'border-bordeaux bg-bordeaux text-parchment-50 shadow-sm'
                  : 'border-ink/15 bg-parchment-50/85 text-ink-muted hover:border-ink/35 hover:text-ink'
              }`}
            >
              {cat === 'ALL' ? 'Semua Karya' : cat}
            </button>
          );
        })}
      </div>

      {leftItems.length > 0 ? (
        <div className="space-y-4">
          {leftItems.map((project) => (
            <ProjectCatalogCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-sm border border-dashed border-ink/25 bg-parchment-50/75 p-4 text-center">
          <p className="font-serif italic text-sm text-bordeaux">
            Menampilkan {filtered.length} karya dalam kategori &ldquo;{selectedCategory}&rdquo;
          </p>
          <p className="mt-1 font-sans text-[11px] text-ink-muted">
            Lihat detail katalog lengkap di halaman sebelah kanan.
          </p>
        </div>
      )}
    </section>
  );
}

/**
 * Page 4 (Right / Recto) — Second half of catalog cards & archival colophon.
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
    <section aria-label="Selected works catalog continued" className="space-y-4">
      {rightItems.map((project) => (
        <ProjectCatalogCard key={project.id} project={project} />
      ))}

      {/* Archival exhibition colophon note */}
      <div className="rounded-sm border border-ink/15 bg-parchment-50/70 px-4 py-3 text-center">
        <p className="font-serif italic text-xs text-ink-soft">
          &ldquo;Setiap karya dirangkai sebagai studi kasus antarmuka, performa, dan detail interaksi.&rdquo;
        </p>
        <p className="mt-1 font-sans text-[9px] uppercase tracking-[0.2em] text-bordeaux">
          Fin du Catalogue · Archives 2024–2025
        </p>
      </div>
    </section>
  );
}
