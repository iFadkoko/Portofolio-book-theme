import React from 'react';

export interface EditorialHeaderProps {
  numeral: string;
  frenchSubtitle: string;
  title: string;
  description?: string;
}

/**
 * Responsive Book Chapter Heading powered by `--bk-*` CSS tokens.
 * Crisp 1:1 pocket-book readability on landscape phones + smooth canonical scaling on tablet/desktop.
 */
export function EditorialHeader({
  numeral,
  frenchSubtitle,
  title,
  description,
}: EditorialHeaderProps) {
  return (
    <header className="mb-2 border-b border-ink/15 pb-1.5">
      <p className="font-serif italic text-[length:var(--bk-meta)] tracking-wide text-bordeaux">
        {numeral} · {frenchSubtitle}
      </p>

      <h1 className="mt-0.5 font-display text-[length:var(--bk-h1)] font-bold leading-tight text-ink">
        {title}
      </h1>

      {description && (
        <p className="mt-0.5 font-serif text-[length:var(--bk-sub)] leading-snug text-ink-soft">
          {description}
        </p>
      )}
    </header>
  );
}
