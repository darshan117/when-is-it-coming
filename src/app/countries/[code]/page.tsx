import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StatusBadge } from '@/components/StatusBadge';
import { getCountries, getCountry } from '@/lib/data';

export function generateStaticParams() {
  return getCountries().map((country) => ({ code: country.code.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const country = getCountry(code);
  if (!country) return { title: 'Country not found' };
  return {
    title: country.country,
    description: `Tracked brand openings and rumors for ${country.country}.`,
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const country = getCountry(code);
  if (!country) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/countries" className="text-sm font-medium text-accent hover:underline">
          All countries
        </Link>
        <p className="mt-4 text-sm font-medium uppercase tracking-[0.16em] text-muted">{country.code}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{country.country}</h1>
        <p className="mt-3 max-w-2xl text-muted">
          {country.expansions.length} tracked brands in this market.
        </p>
      </div>

      <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card shadow-sm">
        {country.expansions.map((expansion) => (
          <li key={expansion.brandSlug} className="grid gap-3 px-5 py-4 md:grid-cols-[12rem_1fr_auto] md:items-center">
            <Link href={`/brands/${expansion.brandSlug}`} className="font-medium hover:underline">
              {expansion.brand}
            </Link>
            <p className="text-sm text-muted">
              {[
                expansion.category,
                expansion.firstOpened ? `First opened ${formatOpened(expansion.firstOpened)}` : null,
                expansion.firstLocation,
                expansion.notes,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
            <StatusBadge status={expansion.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatOpened(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }
  return value;
}
