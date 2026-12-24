import type { ExpansionStatus } from '@/lib/data';

export const STATUS_LABELS: Record<ExpansionStatus, string> = {
  open: 'Open',
  coming_soon: 'Coming soon',
  announced: 'Announced',
  rumored: 'Rumored',
  closed: 'Closed',
};

export const STATUS_STYLES: Record<ExpansionStatus, string> = {
  open: 'bg-emerald-950 text-emerald-200 ring-1 ring-emerald-800',
  coming_soon: 'bg-amber-950 text-amber-200 ring-1 ring-amber-800',
  announced: 'bg-sky-950 text-sky-200 ring-1 ring-sky-800',
  rumored: 'bg-violet-950 text-violet-200 ring-1 ring-violet-800',
  closed: 'bg-zinc-800 text-zinc-300 ring-1 ring-zinc-600',
};
