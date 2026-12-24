'use client';

import { useEffect, useState } from 'react';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export function EasterEggs() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    console.info('%cWHEN IS IT COMING?', 'color:#f0b429;font-weight:700');
    console.info('Hidden details: click the ? in the wordmark, type iddqd, or enter the old arrow code.');

    let konamiIndex = 0;
    let typed = '';

    function show(message: string) {
      setToast(message);
      window.setTimeout(() => setToast(null), 3200);
    }

    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (event.key === KONAMI[konamiIndex]) {
        konamiIndex += 1;
        if (konamiIndex === KONAMI.length) {
          konamiIndex = 0;
          show('Secret sauce unlocked. The tracker still cannot make food arrive faster.');
        }
      } else {
        konamiIndex = event.key === KONAMI[0] ? 1 : 0;
      }

      if (event.key.length === 1) {
        typed = (typed + event.key.toLowerCase()).slice(-5);
        if (typed === 'iddqd') {
          show('God mode does not open restaurants.');
        }
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!toast) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 border border-accent bg-card px-4 py-3 text-sm shadow-lg">
      {toast}
    </div>
  );
}
