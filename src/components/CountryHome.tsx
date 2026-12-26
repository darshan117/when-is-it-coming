'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { BrandLogo } from '@/components/BrandLogo';
import { ExpansionCard } from '@/components/ExpansionCard';
import { getCountryBrief, trackedCountryOptions } from '@/lib/country';
import {
  COUNTRY_EVENT,
  POPULAR_COUNTRY_CODES,
  normalizeCountryCode,
  persistCity,
  persistCountry,
  readStoredCountry,
} from '@/lib/country-preference';
import { cities, type FeedItem } from '@/lib/data';

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(COUNTRY_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(COUNTRY_EVENT, onStoreChange);
  };
}

function getStoredCountry() {
  return readStoredCountry() ?? '';
}

function getServerCountry() {
  return '';
}

export function CountryHome() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const stored = useSyncExternalStore(subscribe, getStoredCountry, getServerCountry);
  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const [query, setQuery] = useState('');
  const options = useMemo(() => trackedCountryOptions(), []);
  const urlCountry = normalizeCountryCode(searchParams.get('country'));
  const selectedCode = urlCountry ?? (stored || undefined);
  const selected = options.find((item) => item.code === selectedCode);
  const brief = selected ? getCountryBrief(selected.code) : undefined;

  useEffect(() => {
    if (!hydrated) return;
    if (urlCountry && urlCountry !== stored) persistCountry(urlCountry);
    if (!urlCountry && stored) {
      const params = new URLSearchParams(searchParams.toString());
      params.set('country', stored);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
  }, [hydrated, pathname, router, searchParams, stored, urlCountry]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return options;
    return options.filter(
      (item) => item.country.toLowerCase().includes(needle) || item.code.toLowerCase().includes(needle),
    );
  }, [options, query]);

  function choose(code: string) {
    persistCountry(code);
    const city = cities.find((item) => item.code === code);
    if (city) persistCity(city.slug);
    const params = new URLSearchParams(searchParams.toString());
    params.set('country', code);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  if (!hydrated) {
    return (
      <section className="panel space-y-3 p-5" aria-busy="true">
        <div className="skeleton h-4 w-28" />
        <div className="skeleton h-10 w-3/4" />
        <div className="skeleton h-24 w-full" />
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div className="panel p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">For my country</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          {selected ? `What is happening in ${selected.country}` : 'Pick your country to personalize the tracker'}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          The choice stays in the URL and on this device. The page then answers what is already open, what is opening next,
          and which tracked chains still have no open listing here.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {POPULAR_COUNTRY_CODES.map((code) => {
            const option = options.find((item) => item.code === code);
            if (!option) return null;
            const active = selectedCode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => choose(code)}
                className={`min-w-[5.5rem] px-3 py-1.5 text-sm font-semibold ${
                  active ? 'bg-accent text-[var(--accent-ink)]' : 'border border-line bg-background'
                }`}
              >
                {option.country}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
          <label className="block">
            <span className="text-sm font-medium">Search countries</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="India, Japan, Paraguay…"
              className="mt-2 w-full border border-line bg-background px-3 py-2.5 text-sm outline-none ring-accent/40 focus:ring-2"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium">All tracked countries</span>
            <select
              value={selectedCode ?? ''}
              onChange={(event) => {
                if (event.target.value) choose(event.target.value);
              }}
              className="mt-2 w-full border border-line bg-background px-3 py-2.5 text-sm outline-none ring-accent/40 focus:ring-2"
            >
              <option value="">Choose a country</option>
              {filtered.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.country}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {brief ? (
        <div className="space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{brief.framing.eyebrow}</p>
            <h3 className="mt-2 max-w-3xl text-2xl font-semibold tracking-tight">{brief.framing.title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{brief.framing.body}</p>
            <Link href={`/countries/${brief.code.toLowerCase()}`} className="mt-3 inline-flex text-sm font-medium text-accent hover:underline">
              Open the full {brief.country} page
            </Link>
          </div>

          <CountryGroup
            title={`Opening next in ${brief.country}`}
            empty={`No tracked brands are currently marked as arriving in ${brief.country}.`}
            items={brief.openingNext}
          />
          <CountryGroup
            title={`Already open in ${brief.country}`}
            empty={`No tracked brands are marked open in ${brief.country} yet.`}
            items={brief.open.slice(0, 8)}
          />

          <div className="space-y-3">
            <h3 className="text-lg font-semibold tracking-tight">Tracked chains with no open listing in {brief.country}</h3>
            <p className="text-sm leading-6 text-muted">
              This list uses the tracker’s country records. A missing open row is not proof a chain has never entered the market.
            </p>
            {brief.missing.length === 0 ? (
              <p className="panel p-4 text-sm text-muted">Every tracked chain with a usable footprint already has an open listing here, or the remaining gaps are not listed as open.</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {brief.missing.map((brand) => (
                  <li key={brand.slug}>
                    <Link href={`/brands/${brand.slug}`} className="panel flex items-center gap-3 p-3 transition hover:border-accent/50">
                      <BrandLogo name={brand.name} src={brand.logo} color={brand.color} size={44} />
                      <span className="min-w-0">
                        <span className="block font-semibold tracking-tight">{brand.name}</span>
                        <span className="block text-sm text-muted">{brand.category}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function CountryGroup({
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
        <p className="panel p-4 text-sm text-muted">{empty}</p>
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          {items.map((item) => (
            <ExpansionCard key={`${item.brandSlug}-${item.code}`} item={item} compact />
          ))}
        </div>
      )}
    </div>
  );
}
