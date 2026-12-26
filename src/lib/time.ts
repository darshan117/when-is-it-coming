const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function parseIsoDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  return new Date(`${value}T00:00:00Z`);
}

export function formatExactDate(value?: string) {
  if (!value) return undefined;
  const date = parseIsoDate(value);
  if (!date) return value;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function daysBetween(from: Date, to: Date) {
  const start = Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate());
  const end = Date.UTC(to.getUTCFullYear(), to.getUTCMonth(), to.getUTCDate());
  return Math.round((end - start) / 86_400_000);
}

export function relativeTimeLabel(value: string | undefined, now = new Date()) {
  const date = parseIsoDate(value);
  if (!date) return undefined;

  const days = daysBetween(date, now);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days === -1) return 'Tomorrow';
  if (days > 1 && days < 14) return `${days} days ago`;
  if (days >= 14 && days < 60) return `${Math.round(days / 7)} weeks ago`;
  if (days >= 60 && days < 365) return `${Math.round(days / 30)} months ago`;
  if (days >= 365) return `${Math.round(days / 365)} years ago`;
  if (days < -1 && days > -14) return `In ${Math.abs(days)} days`;
  if (days <= -14 && days > -60) return `In ${Math.round(Math.abs(days) / 7)} weeks`;
  return `In ${Math.round(Math.abs(days) / 30)} months`;
}

export function countdownLabel(value: string | undefined, now = new Date()) {
  const date = parseIsoDate(value);
  if (!date) return undefined;
  const days = daysBetween(now, date);
  if (days > 1) return `Opens in ${days} days`;
  if (days === 1) return 'Opens tomorrow';
  if (days === 0) return 'Opens today';
  return `Date passed · ${formatExactDate(value)}`;
}

export function openedCue(firstOpened?: string, now = new Date()) {
  const relative = relativeTimeLabel(firstOpened, now);
  const exact = formatExactDate(firstOpened);
  if (relative && exact && parseIsoDate(firstOpened)) return `Opened ${relative.toLowerCase()} · ${exact}`;
  if (exact) return `First opened ${exact}`;
  return undefined;
}

export function monthYear(value?: string) {
  const date = parseIsoDate(value);
  if (!date) return value;
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
