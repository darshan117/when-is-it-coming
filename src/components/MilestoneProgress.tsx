import type { CountryExpansion } from '@/lib/data';
import { milestoneFor } from '@/lib/data';

const STEPS = [
  { id: 'rumored', label: 'Rumored' },
  { id: 'announced', label: 'Announced' },
  { id: 'confirmed', label: 'Location confirmed' },
  { id: 'open', label: 'Open' },
] as const;

export function MilestoneProgress({ expansion }: { expansion: CountryExpansion }) {
  if (expansion.status === 'open' || expansion.status === 'closed') return null;

  const current = milestoneFor(expansion);
  const currentIndex = STEPS.findIndex((step) => step.id === current);
  const progress = ((currentIndex + 1) / STEPS.length) * 100;

  return (
    <div className="mt-3">
      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-accent" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
        Step {currentIndex + 1} of 4 · {STEPS[currentIndex]?.label}
      </p>
    </div>
  );
}
