import type { Metadata } from 'next';
import { MenuCompare } from '@/components/MenuCompare';

export const metadata: Metadata = {
  title: 'Menu comparison',
  description: 'Compare a brand menu across countries, with verified food photos where they exist.',
};

export default async function MenusPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string }>;
}) {
  const { brand } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Menus</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Compare a menu across countries</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Each card uses an official menu source. If a verified photo is missing, the card says so.
        </p>
      </div>
      <MenuCompare initialBrand={brand} />
    </div>
  );
}
