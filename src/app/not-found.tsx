import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="panel mx-auto max-w-lg p-8 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">That brand or country is not in the tracker yet.</p>
      <p className="mt-2 font-mono text-xs text-muted">If you typed a cheat code, this is still a missing page.</p>
      <Link href="/" className="mt-6 inline-flex bg-accent px-4 py-2 text-sm font-semibold text-[var(--accent-ink)]">
        Back to nearby
      </Link>
    </div>
  );
}
