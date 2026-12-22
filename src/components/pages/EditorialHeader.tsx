import React from 'react';

export interface EditorialHeaderProps {
  numeral: string;
  frenchSubtitle: string;
  title: string;
  description?: string;
  rightBadge?: string;
}

/**
 * Shared French Bossa Nova / Jazz Editorial Chapter Masthead
 * Proportioned cleanly for an individual half-spread book page (~420–600px wide).
 */
export function EditorialHeader({
  numeral,
  frenchSubtitle,
  title,
  description,
  rightBadge,
}: EditorialHeaderProps) {
  return (
    <header className="mb-4">
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center justify-center rounded-sm border border-bordeaux/35 bg-bordeaux/10 px-2 py-0.5 font-serif text-[10px] font-semibold uppercase tracking-widest text-bordeaux">
            Ch. {numeral}
          </span>
          <span className="text-brass text-xs" aria-hidden="true">
            ·
          </span>
          <p className="font-serif italic text-xs text-bordeaux xl:text-sm">
            {frenchSubtitle}
          </p>
        </div>

        {rightBadge && (
          <span className="border-b border-brass/50 pb-0.5 font-sans text-[9px] uppercase tracking-[0.16em] text-ink-muted">
            {rightBadge}
          </span>
        )}
      </div>

      <h1 className="font-display text-2xl font-bold leading-tight text-ink xl:text-[1.95rem]">
        {title}
      </h1>

      {description && (
        <p className="mt-1.5 font-serif text-sm leading-snug text-ink-soft xl:text-[15px]">
          {description}
        </p>
      )}

      {/* Editorial hairline rule with centered brass diamond */}
      <div className="relative mt-3.5 flex items-center" aria-hidden="true">
        <div className="editorial-rule w-full" />
        <span className="mx-2 select-none text-[9px] text-brass">◆</span>
        <div className="editorial-rule w-full" />
      </div>
    </header>
  );
}
