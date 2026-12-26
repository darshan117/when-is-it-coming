import { comingPath, type FeedItem } from '@/lib/data';
import { formatExactDate } from '@/lib/time';

const SITE_ORIGIN = 'https://when-is-it-coming.vercel.app';

export function hasExactTargetDate(value?: string) {
  return Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value));
}

export function canAddToCalendar(item: Pick<FeedItem, 'status' | 'targetDate'>) {
  return item.status !== 'open' && item.status !== 'closed' && hasExactTargetDate(item.targetDate);
}

export function calendarEventTitle(item: Pick<FeedItem, 'brand' | 'country'>) {
  return `${item.brand} opens in ${item.country}`;
}

export function calendarEventDetails(item: FeedItem) {
  const date = formatExactDate(item.targetDate);
  const lines = [
    `${item.brand} is dated to open in ${item.country}${date ? ` on ${date}` : ''}.`,
    item.firstLocation ? `First location: ${item.firstLocation}` : undefined,
    item.notes,
    `Tracker: ${SITE_ORIGIN}${comingPath(item.brandSlug, item.code)}`,
  ];
  return lines.filter(Boolean).join('\n');
}

export function googleCalendarUrl(item: FeedItem) {
  if (!item.targetDate || !hasExactTargetDate(item.targetDate)) return undefined;
  const start = item.targetDate.replaceAll('-', '');
  const end = nextUtcDay(item.targetDate).replaceAll('-', '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: calendarEventTitle(item),
    dates: `${start}/${end}`,
    details: calendarEventDetails(item),
    location: item.firstLocation ?? item.country,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcs(item: FeedItem) {
  if (!item.targetDate || !hasExactTargetDate(item.targetDate)) return undefined;
  const stamp = `${item.targetDate.replaceAll('-', '')}T000000Z`;
  const start = item.targetDate.replaceAll('-', '');
  const end = nextUtcDay(item.targetDate).replaceAll('-', '');
  const uid = `${item.brandSlug}-${item.code.toLowerCase()}-${item.targetDate}@when-is-it-coming`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//When Is It Coming//Launch Reminder//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${escapeIcs(calendarEventTitle(item))}`,
    `DESCRIPTION:${escapeIcs(calendarEventDetails(item))}`,
    `LOCATION:${escapeIcs(item.firstLocation ?? item.country)}`,
    `URL:${SITE_ORIGIN}${comingPath(item.brandSlug, item.code)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function icsFilename(item: Pick<FeedItem, 'brandSlug' | 'code' | 'targetDate'>) {
  return `${item.brandSlug}-${item.code.toLowerCase()}-${item.targetDate ?? 'opening'}.ics`;
}

function nextUtcDay(isoDate: string) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

function escapeIcs(value: string) {
  return value.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll(',', '\\,').replaceAll(';', '\\;');
}
