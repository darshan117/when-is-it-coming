'use client';

import { useState } from 'react';

export function ShareButton({
  title,
  text,
  path,
  label = 'Share with a friend',
}: {
  title: string;
  text: string;
  path: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = new URL(path, window.location.origin).toString();
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy this link', url);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void share()}
      className="inline-flex items-center justify-center bg-accent px-3 py-2 text-sm font-semibold text-[var(--accent-ink)]"
    >
      {copied ? 'Link copied' : label}
    </button>
  );
}
