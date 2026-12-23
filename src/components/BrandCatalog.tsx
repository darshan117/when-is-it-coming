'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { BrandLogo } from '@/components/BrandLogo';
import { ORIGIN_LABELS, brands, type OriginRegion } from '@/lib/data';

const REGIONS: Array<OriginRegion | 'all'> = ['all', 'US', 'Europe', 'Japan', 'Global'];

export function BrandCatalog() {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<OriginRegion | 'all'>('all');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return brands.filter((brand) => {
      if (region !== 'all' && brand.originRegion !== region) return false;
      if (!needle) return true;
      return (
        brand.name.toLowerCase().includes(needle) ||
        brand.category.toLowerCase().includes(needle) ||
        brand.headquarters.toLowerCase().includes(needle)
      );
    });
  }, [query, region]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Brands</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {brands.length} chains from the US, Europe, Japan, and the rest of Asia. Open a brand for the country timeline and sources.
        </p>
      </div>

      <div className="sticky top-[3.75rem] z-20 -mx-4 border-y border-line/80 bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search brands"
          className="w-full rounded-2xl border border-line bg-card px-4 py-2.5 text-sm outline-none ring-accent/30 focus:ring-2"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {REGIONS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRegion(value)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                region === value ? 'bg-foreground text-background' : 'bg-card text-foreground/80 ring-1 ring-line'
              }`}
            >
              {value === 'all' ? 'All origins' : ORIGIN_LABELS[value]}
            </button>
          ))}
        </div>
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {filtered.map((brand) => {
          const openCount = brand.expansions.filter((item) => item.status === 'open').length;
          const upcoming = brand.expansions.filter((item) => item.status !== 'open' && item.status !== 'closed').length;
          return (
            <li key={brand.slug}>
              <Link
                href={`/brands/${brand.slug}`}
                className="flex gap-4 rounded-3xl border border-line bg-card p-5 shadow-sm transition hover:border-foreground/20"
              >
                <BrandLogo name={brand.name} src={brand.logo} color={brand.color} size={64} />
                <span className="min-w-0">
                  <span className="block text-xl font-semibold tracking-tight">{brand.name}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {brand.category} · {ORIGIN_LABELS[brand.originRegion]}
                  </span>
                  <span className="mt-3 block text-sm leading-6 text-foreground/80">{brand.description}</span>
                  <span className="mt-3 block text-sm font-medium">
                    Open in {openCount} tracked {openCount === 1 ? 'country' : 'countries'}
                    {upcoming ? ` · ${upcoming} upcoming` : ''}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
