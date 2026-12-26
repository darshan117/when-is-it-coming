'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BrandLogo } from '@/components/BrandLogo';
import { ShareButton } from '@/components/ShareButton';
import { brands } from '@/lib/data';
import {
  getMenuBrand,
  getMenuMarket,
  menuBrands,
  menuComparePath,
  type MenuItem,
  type MenuMarket,
} from '@/lib/menus';

export function MenuCompare({
  initialBrand,
  initialLeft,
  initialRight,
}: {
  initialBrand?: string;
  initialLeft?: string;
  initialRight?: string;
}) {
  const router = useRouter();
  const startBrand = getMenuBrand(initialBrand);
  const startLeft = getMenuMarket(startBrand, initialLeft ?? startBrand.duels[0]?.left);
  const startRight = getMenuMarket(
    startBrand,
    initialRight ?? startBrand.duels[0]?.right ?? startBrand.markets[1]?.code,
  );

  const [brandSlug, setBrandSlug] = useState(startBrand.slug);
  const [leftCode, setLeftCode] = useState(startLeft.code);
  const [rightCode, setRightCode] = useState(
    startRight.code === startLeft.code ? startBrand.markets[1]?.code ?? startLeft.code : startRight.code,
  );

  const guide = getMenuBrand(brandSlug);
  const brand = brands.find((item) => item.slug === guide.slug);
  const left = getMenuMarket(guide, leftCode);
  const right = getMenuMarket(guide, rightCode);
  const sharePath = menuComparePath(guide.slug, left.code, right.code);
  const logo = brand?.logo ?? guide.logo;
  const color = brand?.color ?? guide.color;
  const brandName = brand?.name ?? guide.name;

  const surprises = useMemo(() => {
    return guide.markets.flatMap((market) =>
      market.items
        .filter((item) => item.kind !== 'signature')
        .map((item) => ({ market, item })),
    );
  }, [guide]);

  function sync(nextBrand: string, nextLeft: string, nextRight: string) {
    setBrandSlug(nextBrand);
    setLeftCode(nextLeft);
    setRightCode(nextRight);
    router.replace(menuComparePath(nextBrand, nextLeft, nextRight), { scroll: false });
  }

  function chooseBrand(slug: string) {
    const next = getMenuBrand(slug);
    const duel = next.duels[0];
    sync(next.slug, duel?.left ?? next.markets[0].code, duel?.right ?? next.markets[1]?.code ?? next.markets[0].code);
  }

  function swapCountries() {
    sync(guide.slug, right.code, left.code);
  }

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Start with a surprise</p>
        <div className="grid gap-3 md:grid-cols-2">
          {menuBrands.flatMap((item) =>
            item.duels.slice(0, 1).map((duel) => (
              <button
                key={`${item.slug}-${duel.left}-${duel.right}`}
                type="button"
                onClick={() => sync(item.slug, duel.left, duel.right)}
                className="panel p-4 text-left transition hover:border-accent"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {item.name} · {duel.left} vs {duel.right}
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight">{duel.tease}</p>
              </button>
            )),
          )}
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        {menuBrands.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => chooseBrand(item.slug)}
            className={`px-3 py-1.5 text-sm font-semibold ${
              brandSlug === item.slug ? 'bg-accent text-[var(--accent-ink)]' : 'border border-line bg-card'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo name={brandName} src={logo} color={color} size={56} />
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">{brandName}</h2>
            <p className="max-w-2xl text-sm leading-6 text-muted">{guide.hook}</p>
          </div>
        </div>
        <ShareButton
          title={`${guide.name}: ${left.country} vs ${right.country}`}
          text={guide.hook}
          path={sharePath}
          label="Send this comparison"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-end">
        <CountrySelect
          label="First country"
          value={left.code}
          markets={guide.markets}
          onChange={(code) => sync(guide.slug, code, right.code === code ? left.code : right.code)}
        />
        <button
          type="button"
          onClick={swapCountries}
          className="border border-line bg-card px-3 py-2.5 text-sm font-semibold hover:border-accent"
        >
          Swap countries
        </button>
        <CountrySelect
          label="Second country"
          value={right.code}
          markets={guide.markets}
          onChange={(code) => sync(guide.slug, left.code === code ? right.code : left.code, code)}
        />
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <MarketColumn market={left} other={right} />
        <MarketColumn market={right} other={left} />
      </section>

      <section className="panel p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">What changes</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">
          {left.country} vs {right.country}
        </h3>
        <ul className="mt-4 space-y-3 text-sm leading-6">
          {differenceLines(left, right).map((line) => (
            <li key={line} className="border-l-2 border-accent pl-3">
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">
          Every item and absence below is tied to an official menu or brand page. Prices are omitted because they change by restaurant.
        </p>
      </section>

      <section className="space-y-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Keep scrolling</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight">More local twists on this brand</h3>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {surprises.map(({ market, item }) => (
            <article key={item.id} className="panel overflow-hidden">
              <ItemPhoto item={item} />
              <div className="space-y-2 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {market.country} · {kindLabel(item.kind)}
                </p>
                <h4 className="text-lg font-semibold">{item.name}</h4>
                <p className="text-sm leading-6 text-foreground/85">{item.notes}</p>
                <a href={item.sourceUrl} className="inline-flex text-sm text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                  {item.sourceLabel} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function CountrySelect({
  label,
  value,
  markets,
  onChange,
}: {
  label: string;
  value: string;
  markets: MenuMarket[];
  onChange: (code: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border border-line bg-card px-3 py-2.5 text-sm outline-none ring-accent/40 focus:ring-2"
      >
        {markets.map((market) => (
          <option key={market.code} value={market.code}>
            {market.country}
          </option>
        ))}
      </select>
    </label>
  );
}

function MarketColumn({ market, other }: { market: MenuMarket; other: MenuMarket }) {
  return (
    <article className="panel overflow-hidden">
      <div className="border-b border-line px-4 py-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{market.code}</p>
        <h3 className="text-2xl font-semibold tracking-tight">{market.country}</h3>
      </div>
      <div className="space-y-4 p-4">
        {market.dietary?.length ? (
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Dietary and local adaptation</p>
            {market.dietary.map((callout) => (
              <div key={callout.label} className="border border-line bg-background px-3 py-3">
                <p className="font-semibold">{callout.label}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{callout.notes}</p>
                <a href={callout.sourceUrl} className="mt-2 inline-flex text-sm text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                  {callout.sourceLabel} ↗
                </a>
              </div>
            ))}
          </div>
        ) : null}

        {market.items.map((item) => (
          <div key={item.id} className="overflow-hidden border border-line">
            <ItemPhoto item={item} />
            <div className="space-y-2 p-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{kindLabel(item.kind)}</p>
              <h4 className="text-lg font-semibold">{item.name}</h4>
              <p className="text-sm leading-6 text-foreground/85">{item.notes}</p>
              {item.photo ? (
                <p className="text-xs text-muted">
                  Photo: {item.photo.credit}.{' '}
                  <a href={item.photo.sourceUrl} className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                    Source
                  </a>
                  {item.photo.note ? ` ${item.photo.note}` : ''}
                </p>
              ) : item.photoNote ? (
                <p className="text-xs text-muted">{item.photoNote}</p>
              ) : null}
              <a href={item.sourceUrl} className="inline-flex text-sm text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                {item.sourceLabel} ↗
              </a>
            </div>
          </div>
        ))}

        {market.missing.length > 0 ? (
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Not on this official menu</p>
            {market.missing.map((absence) => (
              <div key={absence.name} className="border border-dashed border-line bg-background px-3 py-3">
                <p className="font-semibold">{absence.name}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{absence.notes}</p>
                <a href={absence.sourceUrl} className="mt-2 inline-flex text-sm text-accent hover:underline" target="_blank" rel="noopener noreferrer">
                  {absence.sourceLabel} ↗
                </a>
              </div>
            ))}
          </div>
        ) : null}

        <p className="text-xs text-muted">
          Compared with {other.country}: look for exclusives, local twists, and the items this country does not list.
        </p>
      </div>
    </article>
  );
}

function ItemPhoto({ item }: { item: MenuItem }) {
  if (!item.photo) {
    return (
      <div className="food-fallback grid h-48 place-items-center px-4 text-center">
        <div>
          <p className="font-display text-3xl tracking-wide">{item.name}</p>
          <p className="mt-2 text-sm text-muted">No verified photo of this exact item.</p>
        </div>
      </div>
    );
  }

  return (
    // Local verified photos from Wikimedia Commons.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={item.photo.src} alt={item.photo.alt} className="h-48 w-full object-cover" />
  );
}

function kindLabel(kind: MenuItem['kind']) {
  switch (kind) {
    case 'exclusive':
      return 'Local exclusive';
    case 'local-twist':
      return 'Local twist';
    case 'seasonal':
      return 'Seasonal';
    default:
      return 'Signature';
  }
}

function differenceLines(left: MenuMarket, right: MenuMarket) {
  const lines: string[] = [];
  const leftNames = new Set(left.items.map((item) => item.name));
  const rightNames = new Set(right.items.map((item) => item.name));

  for (const item of left.items) {
    if (!rightNames.has(item.name)) {
      lines.push(`${left.country} lists ${item.name}. ${right.country} does not list that same item in this comparison.`);
    }
  }
  for (const item of right.items) {
    if (!leftNames.has(item.name)) {
      lines.push(`${right.country} lists ${item.name}. ${left.country} does not list that same item in this comparison.`);
    }
  }
  for (const absence of left.missing) {
    lines.push(`${left.country}: ${absence.name} is not on the official menu used here.`);
  }
  for (const absence of right.missing) {
    lines.push(`${right.country}: ${absence.name} is not on the official menu used here.`);
  }

  return lines.slice(0, 6);
}
