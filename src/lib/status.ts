import type { ExpansionStatus } from '@/lib/data';

export const STATUS_LABELS: Record<ExpansionStatus, string> = {
  open: 'Open',
  coming_soon: 'Coming soon',
  announced: 'Announced',
  rumored: 'Rumored',
  closed: 'Closed',
};

export const STATUS_STYLES: Record<ExpansionStatus, string> = {
  open: 'bg-emerald-100 text-emerald-900 ring-emerald-200',
  coming_soon: 'bg-amber-100 text-amber-950 ring-amber-200',
  announced: 'bg-sky-100 text-sky-950 ring-sky-200',
  rumored: 'bg-violet-100 text-violet-950 ring-violet-200',
  closed: 'bg-zinc-200 text-zinc-700 ring-zinc-300',
};
