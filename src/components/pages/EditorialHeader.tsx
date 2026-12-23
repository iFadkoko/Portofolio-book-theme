import React from 'react';

export interface EditorialHeaderProps {
  numeral: string;
  frenchSubtitle: string;
  title: string;
  description?: string;
}

/**
 * Responsive Book Chapter Heading powered by `--bk-*` CSS tokens.
 * High-contrast editorial typography with a subtle brass-and-ink rule.
 */
export function EditorialHeader({
  numeral,
  frenchSubtitle,
  title,
  description,
}: EditorialHeaderProps) {
  return (
    <header className="mb-2.5 pb-2">
      <div className="flex items-center gap-1.5">
        <span className="font-serif text-[length:var(--bk-sub)] font-semibold italic tracking-wide text-bordeaux">
          {numeral} · {frenchSubtitle}
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-brass/55 via-ink/15 to-transparent"
        />
      </div>

      <h1 className="mt-0.5 font-display text-[length:var(--bk-h1)] font-bold leading-[1.15] tracking-tight text-[#1e1510]">
        {title}
      </h1>

      {description && (
        <p className="mt-1 font-sans text-[length:var(--bk-body)] leading-relaxed text-[#35271d]">
          {description}
        </p>
      )}

      <div className="editorial-rule mt-2 w-full" aria-hidden="true" />
    </header>
  );
}
