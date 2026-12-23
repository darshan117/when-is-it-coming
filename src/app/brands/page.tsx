import type { Metadata } from 'next';
import Link from 'next/link';
import { brands } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Brands',
  description: 'Browse tracked restaurant brands and their international expansion.',
};

export default function BrandsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Brands</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Each brand page lists country status, first openings, and notes from the tracker dataset.
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {brands.map((brand) => {
          const openCount = brand.expansions.filter((item) => item.status === 'open').length;
          return (
            <li key={brand.slug}>
              <Link
                href={`/brands/${brand.slug}`}
                className="block rounded-3xl border border-line bg-card p-5 shadow-sm transition hover:border-foreground/20"
              >
                <span className="block h-1.5 w-12 rounded-full" style={{ backgroundColor: brand.color }} />
                <h2 className="mt-4 text-xl font-semibold tracking-tight">{brand.name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {brand.category} · Founded {brand.founded} · {brand.headquarters}
                </p>
                <p className="mt-3 text-sm leading-6 text-foreground/80">{brand.description}</p>
                <p className="mt-4 text-sm font-medium">
                  Open in {openCount} tracked {openCount === 1 ? 'country' : 'countries'}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
