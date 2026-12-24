'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SiteLogo } from '@/components/SiteLogo';

const links = [
  { href: '/', label: 'Nearby' },
  { href: '/map', label: 'Map' },
  { href: '/menus', label: 'Menus' },
  { href: '/brands', label: 'Brands' },
  { href: '/countries', label: 'Countries' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/92 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <SiteLogo />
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
      </div>
    </header>
  );
}
