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

  return (
    <span
      className="logo-tile relative inline-flex shrink-0 items-center justify-center overflow-hidden"
      style={{ width: Math.round(size * 1.7), height: size }}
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
          width={size}
          height={size}
          className="h-[78%] w-[78%] object-contain"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
