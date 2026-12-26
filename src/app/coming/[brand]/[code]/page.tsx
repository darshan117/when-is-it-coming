import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AddToCalendar } from '@/components/AddToCalendar';
import { BrandLogo } from '@/components/BrandLogo';
import { MilestoneProgress } from '@/components/MilestoneProgress';
import { ShareButton } from '@/components/ShareButton';
import { SourceList } from '@/components/SourceLink';
import { StatusBadge } from '@/components/StatusBadge';
import { CountdownBadge, OpenedCue } from '@/components/TimeCues';
import { comingPath, getBrand, getFeedItem, getFeedItems } from '@/lib/data';
import { formatExactDate } from '@/lib/time';

export function generateStaticParams() {
  return getFeedItems().map((item) => ({
    brand: item.brandSlug,
    code: item.code.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string; code: string }>;
}): Promise<Metadata> {
  const { brand, code } = await params;
  const item = getFeedItem(brand, code);
  if (!item) return { title: 'Opening not found' };
  const title = `${item.brand} in ${item.country}`;
  const description = item.notes ?? `${item.brand} is ${item.status.replace('_', ' ')} in ${item.country}.`;
  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function ComingPage({
  params,
}: {
  params: Promise<{ brand: string; code: string }>;
}) {
  const { brand: brandSlug, code } = await params;
  const item = getFeedItem(brandSlug, code);
  const brand = getBrand(brandSlug);
  if (!item || !brand) notFound();

  const path = comingPath(item.brandSlug, item.code);
  const headline =
    item.status === 'open'
      ? `${item.brand} is open in ${item.country}.`
      : item.status === 'coming_soon'
        ? `${item.brand} is dated for ${item.country}.`
        : `${item.brand} is ${item.status === 'rumored' ? 'rumored' : 'announced'} for ${item.country}.`;

  return (
    <div className="space-y-6">
      <Link href="/" className="text-sm font-medium text-accent hover:underline">
        Back to the tracker
      </Link>

      <section className="panel overflow-hidden">
        <div className="border-b border-line bg-[linear-gradient(135deg,#fff7ea,#f3e2c4)] px-5 py-6 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Show a friend</p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
            <BrandLogo name={brand.name} src={brand.logo} color={brand.color} size={72} />
            <div className="min-w-0">
              <h1 className="text-4xl font-semibold tracking-tight">{headline}</h1>
              <p className="mt-2 text-muted">
                {item.country}
                {item.firstLocation ? ` · ${item.firstLocation}` : ''}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 px-5 py-6 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={item.status} />
            {item.targetDate ? <CountdownBadge targetDate={item.targetDate} /> : null}
            {item.status === 'open' ? <OpenedCue firstOpened={item.firstOpened} /> : null}
            {item.targetDate ? <span className="text-sm text-muted">{formatExactDate(item.targetDate)}</span> : null}
          </div>
          {item.notes ? <p className="max-w-3xl text-base leading-7">{item.notes}</p> : null}
          <MilestoneProgress expansion={item} />
          <SourceList sources={item.sources} />
          <div className="flex flex-wrap gap-2 pt-2">
            <ShareButton
              title={`${item.brand} · ${item.country}`}
              text={headline}
              path={path}
              label="Send this opening"
            />
            <AddToCalendar item={item} />
            <Link href={`/brands/${brand.slug}`} className="border border-line px-3 py-2 text-sm font-semibold hover:border-accent">
              Full {brand.name} tracker
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
