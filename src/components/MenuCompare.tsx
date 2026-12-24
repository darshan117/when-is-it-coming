'use client';

import { useMemo, useState } from 'react';
import { BrandLogo } from '@/components/BrandLogo';
import { brands } from '@/lib/data';
import { getMenuComparisons } from '@/lib/menus';

export function MenuCompare({ initialBrand }: { initialBrand?: string }) {
  const comparable = useMemo(
    () => brands.filter((brand) => getMenuComparisons(brand.slug).length > 0),
    [],
  );
  const [brandSlug, setBrandSlug] = useState(
    comparable.some((brand) => brand.slug === initialBrand) ? initialBrand! : comparable[0]?.slug ?? 'mcdonalds',
  );

  const brand = brands.find((item) => item.slug === brandSlug);
  const comparisons = getMenuComparisons(brandSlug);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {comparable.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setBrandSlug(item.slug)}
            className={`px-3 py-1.5 text-sm font-semibold ${
              brandSlug === item.slug ? 'bg-accent text-[var(--accent-ink)]' : 'border border-line bg-card'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {brand ? (
        <div className="flex items-center gap-3">
          <BrandLogo name={brand.name} src={brand.logo} color={brand.color} size={56} />
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{brand.name}</h2>
            <p className="text-sm text-muted">Country menus below use official brand pages. Prices are omitted because they change by restaurant.</p>
          </div>
        </div>
      ) : null}

      {comparisons.map((comparison) => (
        <section key={comparison.id} className="space-y-3">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">{comparison.title}</h3>
            <p className="mt-1 text-sm text-muted">{comparison.summary}</p>
          </div>
          <div className="grid gap-3 lg:grid-cols-3">
            {comparison.entries.map((entry) => (
              <article key={`${comparison.id}-${entry.code}`} className="panel overflow-hidden">
                {entry.photo ? (
                  // Local verified photos from Wikimedia Commons.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={entry.photo.src} alt={entry.photo.alt} className="h-44 w-full object-cover" />
                ) : (
                  <div className="grid h-44 place-items-center bg-background px-4 text-center text-sm text-muted">
                    No verified photo available for this item.
                  </div>
                )}
                <div className="space-y-2 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {entry.country} · {entry.code}
                  </p>
                  <h4 className="text-lg font-semibold">{entry.itemName}</h4>
                  <p className="text-sm leading-6 text-foreground/85">{entry.notes}</p>
                  {entry.photo ? (
                    <p className="text-xs text-muted">
                      Photo: {entry.photo.credit}.{' '}
                      <a href={entry.photo.sourceUrl} className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                        Source
                      </a>
                    </p>
                  ) : null}
                  <a href={entry.sourceUrl} className="inline-flex text-sm text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                    {entry.sourceLabel} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
