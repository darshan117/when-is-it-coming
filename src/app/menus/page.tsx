import type { Metadata } from 'next';
import { MenuCompare } from '@/components/MenuCompare';
import { getMenuBrand, getMenuMarket } from '@/lib/menus';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string; left?: string; right?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const brand = getMenuBrand(params.brand);
  const left = getMenuMarket(brand, params.left ?? brand.duels[0]?.left);
  const right = getMenuMarket(brand, params.right ?? brand.duels[0]?.right);
  const title = `${brand.name}: ${left.country} vs ${right.country}`;
  const description = brand.hook;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  };
}

export default async function MenusPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string; left?: string; right?: string }>;
}) {
  const { brand, left, right } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Menus</p>
        <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Same brand. Different country. Completely different order.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          Built for travelers and foodies: swap countries in one tap, scan dietary and local-adaptation callouts, and look for the exclusive, the local twist, and the item one menu does not list.
          Share the exact comparison. Every claim links to an official source.
        </p>
      </div>
      <MenuCompare initialBrand={brand} initialLeft={left} initialRight={right} />
    </div>
  );
}
