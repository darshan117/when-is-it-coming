import Link from 'next/link';
import { AddToCalendar } from '@/components/AddToCalendar';
import { BrandLogo } from '@/components/BrandLogo';
import { MilestoneProgress } from '@/components/MilestoneProgress';
import { SourceList } from '@/components/SourceLink';
import { StatusBadge } from '@/components/StatusBadge';
import { CountdownBadge, OpenedCue } from '@/components/TimeCues';
import { comingPath, type FeedItem } from '@/lib/data';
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
    <article className="panel min-w-0 max-w-full overflow-hidden p-4 transition hover:border-accent/50">
      <div className="flex items-start gap-3">
        <BrandLogo name={item.brand} src={item.logo} color={item.color} size={compact ? 48 : 56} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <Link href={`/brands/${item.brandSlug}`} className="block truncate text-base font-semibold tracking-tight hover:text-accent">
                {item.brand}
              </Link>
              <Link href={`/countries/${item.code.toLowerCase()}`} className="block break-words text-sm text-muted hover:text-foreground">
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

          {item.notes ? <p className="mt-2 text-sm leading-6 text-foreground/85">{item.notes}</p> : null}
          {upcoming ? <MilestoneProgress expansion={item} /> : null}
          <SourceList sources={item.sources} />
          <div className="mt-3">
            <AddToCalendar item={item} compact />
          </div>
          <Link href={comingPath(item.brandSlug, item.code)} className="mt-3 inline-flex text-sm font-medium text-accent hover:underline">
            Share this {item.status === 'open' ? 'landing' : 'opening'}
          </Link>
        </div>
      </div>
    </article>
  );
}
