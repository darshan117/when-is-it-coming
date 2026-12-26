import { Suspense } from 'react';
import Link from 'next/link';
import { AddToCalendar } from '@/components/AddToCalendar';
import { BrandLogo } from '@/components/BrandLogo';
import { CityTracker } from '@/components/CityTracker';
import { CountryHome } from '@/components/CountryHome';
import { DiscoveryBand } from '@/components/DiscoveryBand';
import { FeedExplorer } from '@/components/FeedExplorer';
import { ShareButton } from '@/components/ShareButton';
import { SourceList } from '@/components/SourceLink';
import { StatusBadge } from '@/components/StatusBadge';
import { CountdownBadge } from '@/components/TimeCues';
import { comingPath, getBrand, getHotRumors, getJustLanded, getOpeningSoon, getTrackerStats } from '@/lib/data';
import { menuComparePath } from '@/lib/menus';
import { formatExactDate } from '@/lib/time';

export default function HomePage() {
  const stats = getTrackerStats();
  const openingSoon = getOpeningSoon();
  const justLanded = getJustLanded().slice(0, 10);
  const hot = getHotRumors();
  const nextOpening = openingSoon[0];
  const nextBrand = nextOpening ? getBrand(nextOpening.brandSlug) : undefined;

  return (
    <div className="space-y-12">
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">Expansion tracker</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            See which brands are already nearby, and which ones are still on the way.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Status comes first. Then the city, the countdown, and the article that backs it up.
            Send a friend a dated opening, or a menu that changes the moment the country changes.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/map" className="bg-accent px-4 py-2 text-sm font-semibold text-[var(--accent-ink)]">
              Find nearby restaurants
            </Link>
            <Link href={menuComparePath('mcdonalds', 'US', 'IN')} className="border border-line bg-card px-4 py-2 text-sm font-semibold hover:border-accent">
              Compare menus
            </Link>
          </div>
        </div>
        <section className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 lg:grid-cols-1">
          <StatCard label="Brands tracked" value={stats.brandCount} />
          <StatCard label="Countries tracked" value={stats.countryCount} />
          <StatCard label="Upcoming launches" value={stats.upcomingCount} />
        </section>
      </section>

      <Suspense
        fallback={
          <section className="panel space-y-3 p-5" aria-busy="true">
            <div className="skeleton h-4 w-28" />
            <div className="skeleton h-10 w-3/4" />
            <div className="skeleton h-24 w-full" />
          </section>
        }
      >
        <CountryHome />
      </Suspense>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="panel overflow-hidden">
          <div className="grid sm:grid-cols-2">
            {/* Verified McDonald's photos from Wikimedia Commons. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/menus/big-mac.jpg" alt="A McDonald's Big Mac" className="h-44 w-full object-cover sm:h-full" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/menus/maharaja-mac.jpg" alt="A Chicken Maharaja Mac from McDonald's India" className="h-44 w-full object-cover sm:h-full" />
          </div>
          <div className="space-y-3 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Show a friend</p>
            <h2 className="text-2xl font-semibold tracking-tight">The US Big Mac is not India’s Maharaja Mac.</h2>
            <p className="text-sm leading-6 text-muted">
              Official US pages list the beef Big Mac. Official India pages list McAloo Tikki and Chicken Maharaja Mac.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href={menuComparePath('mcdonalds', 'US', 'IN')} className="bg-accent px-3 py-2 text-sm font-semibold text-[var(--accent-ink)]">
                Open this comparison
              </Link>
              <ShareButton
                title="McDonald's: United States vs India"
                text="The US Big Mac is not India's Maharaja Mac."
                path={menuComparePath('mcdonalds', 'US', 'IN')}
                label="Send this comparison"
              />
            </div>
          </div>
        </article>

        {nextOpening ? (
          <article className="panel flex flex-col justify-between p-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Next dated opening</p>
              <div className="mt-3 flex items-start gap-3">
                {nextBrand ? <BrandLogo name={nextBrand.name} src={nextBrand.logo} color={nextBrand.color} size={56} /> : null}
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {nextOpening.brand} · {nextOpening.country}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {nextOpening.firstLocation}
                    {nextOpening.targetDate ? ` · ${formatExactDate(nextOpening.targetDate)}` : ''}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={nextOpening.status} />
                {nextOpening.targetDate ? <CountdownBadge targetDate={nextOpening.targetDate} /> : null}
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{nextOpening.notes}</p>
              <SourceList sources={nextOpening.sources} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={comingPath(nextOpening.brandSlug, nextOpening.code)} className="bg-accent px-3 py-2 text-sm font-semibold text-[var(--accent-ink)]">
                Open this launch
              </Link>
              <ShareButton
                title={`${nextOpening.brand} · ${nextOpening.country}`}
                text={`${nextOpening.brand} is coming to ${nextOpening.country}.`}
                path={comingPath(nextOpening.brandSlug, nextOpening.code)}
                label="Send this opening"
              />
              <AddToCalendar item={nextOpening} />
            </div>
          </article>
        ) : null}
      </section>

      <CityTracker />

      <DiscoveryBand eyebrow="Dated openings" title="Opening soon" items={openingSoon} />
      <DiscoveryBand eyebrow="Fresh landings" title="Just landed" items={justLanded} />
      <DiscoveryBand eyebrow="Watch list" title="Hot rumors and announcements" items={hot} />

      <FeedExplorer />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-card px-4 py-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-1 font-display text-4xl tracking-wide">{value}</p>
    </div>
  );
}
