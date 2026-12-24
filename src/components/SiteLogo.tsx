'use client';

import Link from 'next/link';
import { useState } from 'react';

export function SiteLogo({ compact = false }: { compact?: boolean }) {
  const [clicks, setClicks] = useState(0);
  const unlocked = clicks >= 5;

  return (
    <Link
      href="/"
      className="group flex min-w-0 items-center gap-3"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('[data-logo-q]')) {
          event.preventDefault();
          setClicks((value) => value + 1);
        }
      }}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center border border-accent bg-accent text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-ink)]">
        WI
      </span>
      <span className="min-w-0 leading-none">
        <span className="font-display block text-[1.45rem] text-foreground sm:text-[1.9rem]">
          WHEN IS IT COMING
          <button
            type="button"
            data-logo-q
            className="ml-0.5 text-accent"
            aria-label="Site mark"
          >
            ?
          </button>
        </span>
        {compact ? null : (
          <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            {unlocked ? 'Still coming.' : 'Expansion tracker'}
          </span>
        )}
      </span>
    </Link>
  );
}
