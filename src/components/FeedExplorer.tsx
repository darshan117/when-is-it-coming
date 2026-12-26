'use client';

import { useMemo, useState } from 'react';
import { ExpansionCard } from '@/components/ExpansionCard';
import {
  ORIGIN_LABELS,
  categories,
  getCountries,
  getFeedItems,
  type ExpansionStatus,
  type OriginRegion,
} from '@/lib/data';
import { STATUS_LABELS } from '@/lib/status';

const STATUSES: Array<ExpansionStatus | 'all'> = ['all', 'coming_soon', 'announced', 'rumored', 'open', 'closed'];
const REGIONS: Array<OriginRegion | 'all'> = ['all', 'US', 'Europe', 'Japan', 'Global'];

export function FeedExplorer() {
  const items = useMemo(() => getFeedItems(), []);
  const countries = useMemo(() => getCountries(), []);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<ExpansionStatus | 'all'>('all');
  const [region, setRegion] = useState<OriginRegion | 'all'>('all');
  const [category, setCategory] = useState('all');
  const [country, setCountry] = useState('all');
  const [sourcedOnly, setSourcedOnly] = useState(false);

  const secretMenu = query.trim().toLowerCase() === 'secret menu';

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items
      .filter((item) => (status === 'all' ? true : item.status === status))
      .filter((item) => (region === 'all' ? true : item.originRegion === region))
      .filter((item) => (category === 'all' ? true : item.category === category))
      .filter((item) => (country === 'all' ? true : item.code === country))
      .filter((item) => (sourcedOnly ? Boolean(item.sources?.length) : true))
      .filter((item) => {
        if (!needle || needle === 'secret menu') return true;
        const haystack = [
          item.brand,
          item.country,
          item.code,
          item.category,
          item.firstLocation ?? '',
          item.notes ?? '',
          STATUS_LABELS[item.status],
          item.status.replace('_', ' '),
          ...(item.sources ?? []).flatMap((source) => [source.title, source.publisher]),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(needle);
      })
      .sort((a, b) => {
        const rank = statusOrder(a.status) - statusOrder(b.status);
        if (rank !== 0) return rank;
        return a.brand.localeCompare(b.brand);
      });
  }, [items, query, status, region, category, country, sourcedOnly]);

  return (
    <section className="space-y-4">
      <div className="sticky top-[5.75rem] z-20 -mx-4 border-y border-line bg-[#fff8ee]/95 px-4 py-3 backdrop-blur sm:top-[4.25rem] sm:-mx-6 sm:px-6">
        <label className="sr-only" htmlFor="feed-search">
          Search brands, countries, cities, malls, or statuses
        </label>
        <input
          id="feed-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search brand, country, city, mall, address, or status"
          className="w-full border border-line bg-card px-3 py-2.5 text-sm outline-none ring-accent/40 focus:ring-2"
        />

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {STATUSES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatus(value)}
              className={`shrink-0 px-3 py-1.5 text-xs font-semibold ${
                status === value ? 'bg-accent text-[var(--accent-ink)]' : 'border border-line bg-card'
              }`}
            >
              {value === 'all' ? 'All statuses' : STATUS_LABELS[value]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSourcedOnly((value) => !value)}
            className={`shrink-0 px-3 py-1.5 text-xs font-semibold ${
              sourcedOnly ? 'bg-accent text-[var(--accent-ink)]' : 'border border-line bg-card'
            }`}
          >
            Has news source
          </button>
        </div>

        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          <FilterSelect
            label="Country"
            value={country}
            onChange={setCountry}
            options={[{ value: 'all', label: 'All countries' }, ...countries.map((item) => ({ value: item.code, label: item.country }))]}
          />
          <FilterSelect
            label="Origin"
            value={region}
            onChange={(value) => setRegion(value as OriginRegion | 'all')}
            options={REGIONS.map((value) => ({
              value,
              label: value === 'all' ? 'All origins' : ORIGIN_LABELS[value],
            }))}
          />
          <FilterSelect
            label="Category"
            value={category}
            onChange={setCategory}
            options={[{ value: 'all', label: 'All categories' }, ...categories().map((value) => ({ value, label: value }))]}
          />
        </div>
      </div>

      <div className="space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Full tracker</p>
        <h2 className="text-2xl font-semibold tracking-tight">Every opening, rumor, and landing</h2>
        <p className="text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
        </p>
      </div>

      {secretMenu ? (
        <p className="panel p-4 text-sm text-accent">
          Secret menu: there is no hidden burger. There is a hidden reminder that rumored is not the same as open.
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <p className="panel p-6 text-sm text-muted">No matching expansions. Try another filter.</p>
      ) : (
        <div className="grid min-w-0 gap-3 lg:grid-cols-2">
          {filtered.map((item) => (
            <ExpansionCard key={`${item.brandSlug}-${item.code}`} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border border-line bg-card px-3 py-2.5 text-sm outline-none ring-accent/40 focus:ring-2"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function statusOrder(status: ExpansionStatus) {
  switch (status) {
    case 'coming_soon':
      return 0;
    case 'announced':
      return 1;
    case 'rumored':
      return 2;
    case 'open':
      return 3;
    case 'closed':
      return 4;
  }
}
