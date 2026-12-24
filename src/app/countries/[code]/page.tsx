import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExpansionCard } from '@/components/ExpansionCard';
import { getCountries, getCountry, type ExpansionStatus, type FeedItem } from '@/lib/data';
import { STATUS_LABELS } from '@/lib/status';

const GROUPS: ExpansionStatus[] = ['coming_soon', 'announced', 'rumored', 'open', 'closed'];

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
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{country.code}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{country.country}</h1>
        <p className="mt-3 max-w-2xl text-muted">
          {country.expansions.length} tracked {country.expansions.length === 1 ? 'brand' : 'brands'} in this market.
        </p>
      </div>

      {GROUPS.map((status) => {
        const items = country.expansions.filter((item) => item.status === status) as FeedItem[];
        if (items.length === 0) return null;
        return (
          <section key={status} className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">{STATUS_LABELS[status]}</h2>
            <div className="grid gap-3">
              {items.map((item) => (
                <ExpansionCard key={`${item.brandSlug}-${item.code}`} item={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
