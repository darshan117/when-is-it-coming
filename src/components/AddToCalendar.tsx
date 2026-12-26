'use client';

import { buildIcs, canAddToCalendar, googleCalendarUrl, icsFilename } from '@/lib/calendar';
import type { FeedItem } from '@/lib/data';

export function AddToCalendar({ item, compact = false }: { item: FeedItem; compact?: boolean }) {
  if (!canAddToCalendar(item)) return null;

  const googleUrl = googleCalendarUrl(item);

  function downloadIcs() {
    const ics = buildIcs(item);
    if (!ics) return;
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = icsFilename(item);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={`flex flex-wrap gap-2 ${compact ? '' : 'pt-1'}`}>
      {googleUrl ? (
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-line bg-card px-3 py-2 text-sm font-semibold hover:border-accent"
        >
          Add to Google Calendar
        </a>
      ) : null}
      <button
        type="button"
        onClick={downloadIcs}
        className="border border-line bg-card px-3 py-2 text-sm font-semibold hover:border-accent"
      >
        Download .ics
      </button>
    </div>
  );
}
