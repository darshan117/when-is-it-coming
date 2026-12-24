import type { ExpansionStatus } from '@/lib/data';

export const STATUS_LABELS: Record<ExpansionStatus, string> = {
  open: 'Open',
  coming_soon: 'Coming soon',
  announced: 'Announced',
  rumored: 'Rumored',
  closed: 'Closed',
};

export const STATUS_STYLES: Record<ExpansionStatus, string> = {
  open: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200',
  coming_soon: 'bg-amber-50 text-amber-900 ring-1 ring-amber-200',
  announced: 'bg-sky-50 text-sky-800 ring-1 ring-sky-200',
  rumored: 'bg-violet-50 text-violet-800 ring-1 ring-violet-200',
  closed: 'bg-stone-100 text-stone-600 ring-1 ring-stone-300',
};
