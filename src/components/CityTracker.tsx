'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { ExpansionCard } from '@/components/ExpansionCard';
import { cities, getNearbyForCountry, type City, type FeedItem } from '@/lib/data';
import {
  CITY_EVENT,
  CITY_STORAGE_KEY,
  COUNTRY_EVENT,
  persistCity,
  readStoredCountry,
} from '@/lib/country-preference';

const DEFAULT_CITY = 'cologne';

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(CITY_EVENT, onStoreChange);
  window.addEventListener(COUNTRY_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(CITY_EVENT, onStoreChange);
    window.removeEventListener(COUNTRY_EVENT, onStoreChange);
  };
}

function getCitySlug() {
  const storedCity = window.localStorage.getItem(CITY_STORAGE_KEY);
  const storedCountry = readStoredCountry();
  if (storedCity && cities.some((city) => city.slug === storedCity)) {
    const city = cities.find((item) => item.slug === storedCity);
    if (!storedCountry || city?.code === storedCountry) return storedCity;
  }
  if (storedCountry) {
    return cities.find((city) => city.code === storedCountry)?.slug ?? storedCity ?? DEFAULT_CITY;
  }
  return storedCity ?? DEFAULT_CITY;
}

function getServerCitySlug() {
  return DEFAULT_CITY;
}

export function CityTracker() {
  const storedSlug = useSyncExternalStore(subscribe, getCitySlug, getServerCitySlug);
  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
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

  const nearby = getNearbyForCountry(selectedCity.code).map(({ brand, expansion }) => ({
    ...expansion,
    brand: brand.name,
    brandSlug: brand.slug,
    color: brand.color,
    logo: brand.logo,
    category: brand.category,
    originRegion: brand.originRegion,
  })) satisfies FeedItem[];

  const arriving = nearby.filter((item) => item.status !== 'open' && item.status !== 'closed');
  const highlighted = arriving.filter((item) => selectedCity.highlightRegions.includes(item.originRegion));
  const highlightedKeys = new Set(highlighted.map((item) => `${item.brandSlug}-${item.code}`));
  const otherArrivals = arriving.filter((item) => !highlightedKeys.has(`${item.brandSlug}-${item.code}`));
  const alreadyOpen = nearby.filter((item) => item.status === 'open');

  if (!hydrated) {
    return (
      <section className="grid items-start gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]" aria-busy="true">
        <div className="panel h-80 animate-pulse" />
        <div className="space-y-3">
          <div className="panel h-28 animate-pulse" />
          <div className="panel h-28 animate-pulse" />
        </div>
      </section>
    );
  }

  return (
    <section className="grid items-start gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <div className="panel p-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Your city</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{selectedCity.name}</h2>
        <p className="text-sm text-muted">{selectedCity.country}</p>
        <p className="mt-3 text-sm leading-6 text-foreground/85">{selectedCity.vibe}</p>

        <label className="mt-5 block text-sm font-medium" htmlFor="city-search">
          Find a city
        </label>
        <input
          id="city-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search city or country"
          className="mt-2 w-full border border-line bg-background px-3 py-2 text-sm outline-none ring-accent/40 focus:ring-2"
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
        {highlighted.length > 0 ? (
          <NearbyGroup title={`High-hype for ${selectedCity.name}`} empty="" items={highlighted} />
        ) : null}
        <NearbyGroup
          title={highlighted.length > 0 ? `Also coming to ${selectedCity.country}` : `Coming to ${selectedCity.country}`}
          empty={highlighted.length > 0 ? `No other tracked brands are marked as arriving in ${selectedCity.country}.` : `No tracked brands are currently marked as arriving in ${selectedCity.country}.`}
          items={highlighted.length > 0 ? otherArrivals : arriving}
        />
        <NearbyGroup
          title={`Already open in ${selectedCity.country}`}
          empty={`No tracked brands are marked open in ${selectedCity.country} yet.`}
          items={alreadyOpen.slice(0, 8)}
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
      className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition ${
        selected ? 'bg-accent text-[var(--accent-ink)]' : 'hover:bg-background'
      }`}
    >
      <span className="font-medium">{city.name}</span>
      <span className={selected ? 'text-[var(--accent-ink)]/70' : 'text-muted'}>{city.code}</span>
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
  items: FeedItem[];
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      {items.length === 0 ? (
        empty ? <p className="panel p-4 text-sm text-muted">{empty}</p> : null
      ) : (
        <div className="grid gap-3">
          {items.map((item) => (
            <ExpansionCard key={`${item.brandSlug}-${item.code}`} item={item} compact />
          ))}
        </div>
      )}
    </div>
  );
}
