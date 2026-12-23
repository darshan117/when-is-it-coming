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
      <section className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Expansion tracker</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          See which brands are already nearby, and which ones are still on the way.
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Status comes first. Then the city, the countdown, and the article that backs it up.
          Pick a city, scan the bands, and keep scrolling.
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Brands tracked" value={stats.brandCount} />
        <StatCard label="Countries tracked" value={stats.countryCount} />
        <StatCard label="Upcoming launches" value={stats.upcomingCount} />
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
    <div className="rounded-3xl border border-line bg-card px-5 py-4 shadow-sm">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}
