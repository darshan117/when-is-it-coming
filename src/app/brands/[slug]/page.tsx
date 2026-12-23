import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StatusBadge } from '@/components/StatusBadge';
import { brands, getBrand } from '@/lib/data';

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
        <span className="mt-4 block h-1.5 w-14 rounded-full" style={{ backgroundColor: brand.color }} />
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">{brand.name}</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-muted">{brand.description}</p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Category" value={brand.category} />
        <Stat label="Founded" value={String(brand.founded)} />
        <Stat label="Headquarters" value={brand.headquarters} />
        <Stat label="Global locations" value={brand.globalLocations.toLocaleString()} />
      </dl>

      <section className="overflow-hidden rounded-3xl border border-line bg-card shadow-sm">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-lg font-semibold tracking-tight">Country tracker</h2>
        </div>
        <ul className="divide-y divide-line">
          {brand.expansions.map((expansion) => (
            <li key={expansion.code} className="grid gap-3 px-5 py-4 md:grid-cols-[10rem_1fr_auto] md:items-center">
              <Link href={`/countries/${expansion.code.toLowerCase()}`} className="font-medium hover:underline">
                {expansion.country}
              </Link>
              <p className="text-sm text-muted">
                {[
                  expansion.firstOpened ? `First opened ${formatOpened(expansion.firstOpened)}` : null,
                  expansion.locations ? `${expansion.locations.toLocaleString()} locations` : null,
                  expansion.firstLocation,
                  expansion.menuQuirks,
                  expansion.notes,
                ]
                  .filter(Boolean)
                  .join(' · ') || 'No extra notes yet'}
              </p>
              <StatusBadge status={expansion.status} />
            </li>
          ))}
        </ul>
      </section>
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-line bg-card p-4 shadow-sm">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
