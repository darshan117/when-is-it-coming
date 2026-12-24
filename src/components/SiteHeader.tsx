import Link from 'next/link';

const links = [
  { href: '/', label: 'Nearby' },
  { href: '/brands', label: 'Brands' },
  { href: '/countries', label: 'Countries' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-card/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link href="/" className="flex min-w-0 items-baseline gap-2">
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">When Is It Coming?</span>
          <span className="hidden text-sm text-muted md:inline">Brand expansion tracker</span>
        </Link>
        <nav className="flex shrink-0 items-center gap-0.5 text-sm font-medium sm:gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-2 py-1.5 text-foreground/80 transition hover:bg-background hover:text-foreground sm:px-3"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
