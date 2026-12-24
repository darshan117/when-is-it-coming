import type { ExpansionStatus } from '@/lib/data';
import { STATUS_LABELS, STATUS_STYLES } from '@/lib/status';

export function StatusBadge({ status }: { status: ExpansionStatus }) {
  return (
    <span className={`inline-flex items-center px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}
