import type { Metadata } from 'next';
import Link from 'next/link';
import { getCountries } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Countries',
  description: 'See which tracked brands are open, announced, or still rumored in each country.',
};

export default function CountriesPage() {
  const countries = getCountries();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Countries</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {countries.length} markets. Each page groups brands by status, with logos and source links.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <li key={country.code}>
            <Link
              href={`/countries/${country.code.toLowerCase()}`}
              className="block rounded-3xl border border-line bg-card p-5 shadow-sm transition hover:border-foreground/20"
            >
              <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted">{country.code}</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">{country.country}</h2>
              <p className="mt-2 text-sm text-muted">
                {country.openCount} open · {country.upcomingCount} upcoming · {country.trackedCount} tracked
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
