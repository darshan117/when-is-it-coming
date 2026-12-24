'use client';

import { useState } from 'react';

export function BrandLogo({
  name,
  src,
  color,
  size = 48,
}: {
  name: string;
  src: string;
  color: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
  const width = Math.round(size * 1.55);

  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
      style={{ width, height: size }}
    >
      {failed ? (
        <span
          className="flex h-full w-full items-center justify-center text-xs font-semibold text-white"
          style={{ backgroundColor: color }}
          aria-hidden
        >
          {initials}
        </span>
      ) : (
        // Local public assets; onError swaps to a brand-color monogram so a broken icon never appears.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`${name} logo`}
          width={width}
          height={size}
          className="h-[78%] w-[86%] object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
