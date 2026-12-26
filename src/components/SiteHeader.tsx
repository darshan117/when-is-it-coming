'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { SiteLogo } from '@/components/SiteLogo';
import { trackedCountryOptions } from '@/lib/country';
import { COUNTRY_EVENT, persistCountry, readStoredCountry } from '@/lib/country-preference';

const links = [
  { href: '/', label: 'Nearby' },
  { href: '/map', label: 'Map' },
  { href: '/menus', label: 'Menus' },
  { href: '/brands', label: 'Brands' },
  { href: '/countries', label: 'Countries' },
];

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(COUNTRY_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(COUNTRY_EVENT, onStoreChange);
  };
}

function getCountry() {
  return readStoredCountry() ?? '';
}

function getServerCountry() {
  return '';
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const country = useSyncExternalStore(subscribe, getCountry, getServerCountry);
  const options = trackedCountryOptions();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[#fff8ee]/92 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3">
        <div className="flex items-center justify-between gap-3">
          <SiteLogo />
          <label className="sm:hidden">
            <span className="sr-only">My country</span>
            <select
              value={country}
              onChange={(event) => {
                if (!event.target.value) return;
                persistCountry(event.target.value);
                router.push(`/?country=${event.target.value}`);
              }}
              className="max-w-[9.5rem] border border-line bg-card px-2 py-1.5 text-xs"
            >
              <option value="">My country</option>
              {options.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.country}
                </option>
              ))}
            </select>
          </label>
        </div>
        <nav className="flex items-center gap-0.5 overflow-x-auto text-sm font-medium">
          {links.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2.5 py-1.5 transition sm:px-3 ${
                  active ? 'bg-accent text-[var(--accent-ink)]' : 'text-foreground/80 hover:bg-card hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <label className="hidden sm:block">
          <span className="sr-only">My country</span>
          <select
            value={country}
            onChange={(event) => {
              if (!event.target.value) return;
              persistCountry(event.target.value);
              router.push(`/?country=${event.target.value}`);
            }}
            className="border border-line bg-card px-2 py-1.5 text-sm"
          >
            <option value="">My country</option>
            {options.map((item) => (
              <option key={item.code} value={item.code}>
                {item.country}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  );
}
