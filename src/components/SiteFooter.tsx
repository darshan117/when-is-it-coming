'use client';

import { useState } from 'react';

export function SiteFooter() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="border-t border-line px-4 py-6 text-center text-sm text-muted">
      <p>Rumored, announced, and coming-soon stories link to the reporting behind them.</p>
      <button
        type="button"
        className="mt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-muted/70 hover:text-accent"
        onClick={() => setOpen((value) => !value)}
      >
        id
      </button>
      {open ? (
        <p className="mx-auto mt-2 max-w-md font-mono text-xs text-accent">
          Fast paths only. No fake dates. If a brand is late, the countdown stays honest.
        </p>
      ) : null}
    </footer>
  );
}
