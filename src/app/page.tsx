import Link from 'next/link';
import { CityTracker } from '@/components/CityTracker';
import { StatusBadge } from '@/components/StatusBadge';
import { brands, getRecentExpansions } from '@/lib/data';

export default function HomePage() {
  const recent = getRecentExpansions();

  return (
    <div className="space-y-10">
      <section className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Expansion tracker</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          See which brands are already nearby, and which ones are still on the way.
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Pick a city to get a country-level snapshot of openings, announcements, and rumors.
          Then jump into a brand or country page for the full timeline.
        </p>
      </section>

      <CityTracker />

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-card p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold tracking-tight">Tracked brands</h2>
            <Link href="/brands" className="text-sm font-medium text-accent hover:underline">
              View all
            </Link>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/brands/${brand.slug}`}
                  className="block rounded-2xl border border-line px-4 py-3 transition hover:border-foreground/20 hover:bg-background"
                >
                  <span className="block h-1.5 w-10 rounded-full" style={{ backgroundColor: brand.color }} />
                  <span className="mt-3 block font-medium">{brand.name}</span>
                  <span className="text-sm text-muted">{brand.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-line bg-card p-5 shadow-sm">
          <h2 className="text-lg font-semibold tracking-tight">Recent expansion notes</h2>
          <ul className="mt-4 divide-y divide-line">
            {recent.map((item) => (
              <li key={`${item.brandSlug}-${item.code}`} className="flex items-start justify-between gap-3 py-3">
                <div>
                  <Link href={`/brands/${item.brandSlug}`} className="font-medium hover:underline">
                    {item.brand}
                  </Link>
                  <p className="text-sm text-muted">
                    {item.country}
                    {item.notes ? ` · ${item.notes}` : ''}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
