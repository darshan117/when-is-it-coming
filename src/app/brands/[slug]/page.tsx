import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BrandLogo } from '@/components/BrandLogo';
import { MilestoneProgress } from '@/components/MilestoneProgress';
import { SourceList } from '@/components/SourceLink';
import { StatusBadge } from '@/components/StatusBadge';
import { CountdownBadge, OpenedCue } from '@/components/TimeCues';
import { ORIGIN_LABELS, brands, getBrand } from '@/lib/data';
import { formatExactDate } from '@/lib/time';

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return { title: 'Brand not found' };
  return {
    title: brand.name,
    description: brand.description,
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/brands" className="text-sm font-medium text-accent hover:underline">
          All brands
        </Link>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
          <BrandLogo name={brand.name} src={brand.logo} color={brand.color} size={88} />
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted">
              {ORIGIN_LABELS[brand.originRegion]} · {brand.category}
            </p>
            <h1 className="mt-1 text-4xl font-semibold tracking-tight">{brand.name}</h1>
            <p className="mt-3 max-w-3xl text-lg leading-8 text-muted">{brand.description}</p>
          </div>
        </div>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Founded" value={String(brand.founded)} />
        <Stat label="Headquarters" value={brand.headquarters} />
        <Stat label="Global locations" value={brand.globalLocations.toLocaleString()} />
        <Stat label="Brand footprint" value={`${brand.countriesCount} countries`} />
      </dl>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Country tracker</h2>
        <ul className="grid gap-4">
          {brand.expansions.map((expansion) => (
            <li key={expansion.code} className="rounded-3xl border border-line bg-card p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link href={`/countries/${expansion.code.toLowerCase()}`} className="text-lg font-semibold hover:underline">
                    {expansion.country}
                  </Link>
                  <p className="mt-1 text-sm text-muted">
                    {[
                      expansion.firstLocation,
                      expansion.locations ? `${expansion.locations.toLocaleString()} locations` : null,
                      expansion.menuQuirks,
                    ]
                      .filter(Boolean)
                      .join(' · ') || 'No extra location notes yet'}
                  </p>
                </div>
                <StatusBadge status={expansion.status} />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
                {expansion.targetDate ? <CountdownBadge targetDate={expansion.targetDate} /> : null}
                {expansion.status === 'open' ? <OpenedCue firstOpened={expansion.firstOpened} /> : null}
                {expansion.targetDate ? <span>{formatExactDate(expansion.targetDate)}</span> : null}
              </div>
              {expansion.notes ? <p className="mt-2 text-sm leading-6 text-foreground/80">{expansion.notes}</p> : null}
              <MilestoneProgress expansion={expansion} />
              <SourceList sources={expansion.sources} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-line bg-card p-4 shadow-sm">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
