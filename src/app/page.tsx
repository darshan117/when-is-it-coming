import Link from 'next/link';
import { CityTracker } from '@/components/CityTracker';
import { DiscoveryBand } from '@/components/DiscoveryBand';
import { FeedExplorer } from '@/components/FeedExplorer';
import { getHotRumors, getJustLanded, getOpeningSoon, getTrackerStats } from '@/lib/data';

export default function HomePage() {
  const stats = getTrackerStats();
  const openingSoon = getOpeningSoon();
  const justLanded = getJustLanded().slice(0, 10);
  const hot = getHotRumors();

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
            Use the map for the closest restaurant, or compare a menu across countries.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/map" className="bg-accent px-4 py-2 text-sm font-semibold text-[var(--accent-ink)]">
              Find nearby restaurants
            </Link>
            <Link href="/menus" className="border border-line px-4 py-2 text-sm font-semibold hover:border-accent">
              Compare menus
            </Link>
          </div>
        </div>
        <section className="grid gap-px bg-line sm:grid-cols-3 lg:grid-cols-1">
          <StatCard label="Brands tracked" value={stats.brandCount} />
          <StatCard label="Countries tracked" value={stats.countryCount} />
          <StatCard label="Upcoming launches" value={stats.upcomingCount} />
        </section>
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
