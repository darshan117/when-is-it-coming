'use client';

import { useSyncExternalStore } from 'react';
import { countdownLabel, formatExactDate, openedCue } from '@/lib/time';

function subscribe(onStoreChange: () => void) {
  const timer = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(timer);
}

function getNow() {
  return Date.now();
}

function getServerNow() {
  return 0;
}

function useNow() {
  return useSyncExternalStore(subscribe, getNow, getServerNow);
}

export function CountdownBadge({ targetDate }: { targetDate?: string }) {
  const nowMs = useNow();
  const exact = formatExactDate(targetDate);
  const label = nowMs ? countdownLabel(targetDate, new Date(nowMs)) : exact ? `Opens ${exact}` : undefined;
  if (!label) return null;

  return (
    <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-950 ring-1 ring-inset ring-amber-200">
      {label}
    </span>
  );
}

export function OpenedCue({ firstOpened }: { firstOpened?: string }) {
  const nowMs = useNow();
  const exact = formatExactDate(firstOpened);
  const label = nowMs ? openedCue(firstOpened, new Date(nowMs)) : exact ? `First opened ${exact}` : undefined;
  if (!label) return null;
  return <span>{label}</span>;
}
