'use client';

import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { StatusBadge } from '@/components/StatusBadge';
import { cities, getNearbyForCountry, type City } from '@/lib/data';

const STORAGE_KEY = 'when-is-it-coming:city';
const DEFAULT_CITY = 'cologne';

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener('when-is-it-coming:city', onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener('when-is-it-coming:city', onStoreChange);
  };
}

function getCitySlug() {
  return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_CITY;
}

function getServerCitySlug() {
  return DEFAULT_CITY;
}

function persistCity(slug: string) {
  window.localStorage.setItem(STORAGE_KEY, slug);
  window.dispatchEvent(new Event('when-is-it-coming:city'));
}

export function CityTracker() {
  const storedSlug = useSyncExternalStore(subscribe, getCitySlug, getServerCitySlug);
  const [query, setQuery] = useState('');

  const selectedCity = cities.find((city) => city.slug === storedSlug) ?? cities.find((city) => city.slug === DEFAULT_CITY)!;

  const filteredCities = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return cities;
    return cities.filter(
      (city) =>
        city.name.toLowerCase().includes(needle) ||
        city.country.toLowerCase().includes(needle),
    );
  }, [query]);

  const nearby = getNearbyForCountry(selectedCity.code);
  const arriving = nearby.filter((item) => item.expansion.status !== 'open');
  const alreadyOpen = nearby.filter((item) => item.expansion.status === 'open');

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <div className="rounded-3xl border border-line bg-card p-5 shadow-sm">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Your city</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{selectedCity.name}</h2>
        <p className="text-sm text-muted">{selectedCity.country}</p>

        <label className="mt-5 block text-sm font-medium" htmlFor="city-search">
          Find a city
        </label>
        <input
          id="city-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search city or country"
          className="mt-2 w-full rounded-2xl border border-line bg-background px-3 py-2 text-sm outline-none ring-accent/30 focus:ring-2"
        />

        <ul className="mt-3 max-h-80 space-y-1 overflow-auto pr-1">
          {filteredCities.length === 0 ? (
            <li className="px-3 py-2 text-sm text-muted">No matching cities.</li>
          ) : (
            filteredCities.map((city) => (
              <li key={city.slug}>
                <CityButton
                  city={city}
                  selected={city.slug === selectedCity.slug}
                  onSelect={() => persistCity(city.slug)}
                />
              </li>
            ))
          )}
        </ul>
      </div>

      <div className="space-y-6">
        <NearbyGroup
          title={`Coming to ${selectedCity.country}`}
          empty={`No tracked brands are currently marked as arriving in ${selectedCity.country}.`}
          items={arriving}
        />
        <NearbyGroup
          title={`Already open in ${selectedCity.country}`}
          empty={`No tracked brands are marked open in ${selectedCity.country} yet.`}
          items={alreadyOpen}
        />
      </div>
    </section>
  );
}

function CityButton({
  city,
  selected,
  onSelect,
}: {
  city: City;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left text-sm transition ${
        selected ? 'bg-foreground text-background' : 'hover:bg-background'
      }`}
    >
      <span className="font-medium">{city.name}</span>
      <span className={selected ? 'text-background/70' : 'text-muted'}>{city.code}</span>
    </button>
  );
}

function NearbyGroup({
  title,
  empty,
  items,
}: {
  title: string;
  empty: string;
  items: ReturnType<typeof getNearbyForCountry>;
}) {
  return (
    <div className="rounded-3xl border border-line bg-card p-5 shadow-sm">
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {items.map(({ brand, expansion }) => (
            <li key={brand.slug} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link href={`/brands/${brand.slug}`} className="font-medium hover:underline">
                  {brand.name}
                </Link>
                <p className="text-sm text-muted">
                  {brand.category}
                  {expansion.firstLocation ? ` · ${expansion.firstLocation}` : ''}
                  {expansion.notes ? ` · ${expansion.notes}` : ''}
                </p>
              </div>
              <StatusBadge status={expansion.status} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
