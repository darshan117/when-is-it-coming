import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { MilestoneProgress } from '@/components/MilestoneProgress';
import { SourceList } from '@/components/SourceLink';
import { StatusBadge } from '@/components/StatusBadge';
import { CountdownBadge, OpenedCue } from '@/components/TimeCues';
import type { FeedItem } from '@/lib/data';
import { formatExactDate } from '@/lib/time';

export function ExpansionCard({
  item,
  compact = false,
}: {
  item: FeedItem;
  compact?: boolean;
}) {
  const upcoming = item.status !== 'open' && item.status !== 'closed';

  return (
    <article className="min-w-0 max-w-full overflow-hidden rounded-3xl border border-line bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-md">
      <div className="flex items-start gap-3">
        <BrandLogo name={item.brand} src={item.logo} color={item.color} size={compact ? 44 : 52} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <Link href={`/brands/${item.brandSlug}`} className="block truncate text-base font-semibold tracking-tight hover:underline">
                {item.brand}
              </Link>
              <Link href={`/countries/${item.code.toLowerCase()}`} className="block break-words text-sm text-muted hover:underline">
                {item.country}
                {item.firstLocation ? ` · ${item.firstLocation}` : ''}
              </Link>
            </div>
            <span className="shrink-0">
              <StatusBadge status={item.status} />
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
            {item.targetDate ? <CountdownBadge targetDate={item.targetDate} /> : null}
            {item.status === 'open' && item.firstOpened ? <OpenedCue firstOpened={item.firstOpened} /> : null}
            {item.status !== 'open' && item.targetDate ? <span>{formatExactDate(item.targetDate)}</span> : null}
            {item.locations ? <span>{item.locations.toLocaleString()} locations</span> : null}
          </div>

          {item.notes ? <p className="mt-2 text-sm leading-6 text-foreground/80">{item.notes}</p> : null}
          {upcoming ? <MilestoneProgress expansion={item} /> : null}
          <SourceList sources={item.sources} />
        </div>
      </div>
    </article>
  );
}
