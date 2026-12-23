import Link from 'next/link';

const links = [
  { href: '/', label: 'Nearby' },
  { href: '/brands', label: 'Brands' },
  { href: '/countries', label: 'Countries' },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line/80 bg-card/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="whitespace-nowrap text-lg font-semibold tracking-tight">When Is It Coming?</span>
          <span className="hidden text-sm text-muted sm:inline">Brand expansion tracker</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-foreground/80 transition hover:bg-background hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
