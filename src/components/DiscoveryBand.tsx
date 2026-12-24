import { ExpansionCard } from '@/components/ExpansionCard';
import type { FeedItem } from '@/lib/data';

export function DiscoveryBand({
  title,
  eyebrow,
  items,
}: {
  title: string;
  eyebrow: string;
  items: FeedItem[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-3">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {items.map((item) => (
          <div key={`${item.brandSlug}-${item.code}`} className="w-[min(22rem,85vw)] shrink-0">
            <ExpansionCard item={item} compact />
          </div>
        ))}
      </div>
    </section>
  );
}
