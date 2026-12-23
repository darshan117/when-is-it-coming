import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-line bg-card p-8 text-center shadow-sm">
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">That brand or country is not in the tracker yet.</p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
      >
        Back to nearby
      </Link>
    </div>
  );
}
