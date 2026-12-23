import type { ExpansionSource } from '@/lib/data';

export function SourceLink({ source }: { source: ExpansionSource }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex max-w-full items-center gap-1 rounded-full border border-line bg-background px-2.5 py-1 text-xs font-medium text-foreground/80 transition hover:border-foreground/20 hover:text-foreground"
    >
      <span className="truncate">Read: {source.publisher}</span>
      <span aria-hidden>↗</span>
    </a>
  );
}

export function SourceList({ sources }: { sources?: ExpansionSource[] }) {
  if (!sources?.length) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {sources.map((item) => (
        <SourceLink key={item.url} source={item} />
      ))}
    </div>
  );
}
