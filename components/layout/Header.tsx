import Link from 'next/link';
import { Search } from 'lucide-react';

const LIVE_COUNTRIES = [
  { slug: 'nigeria', name: 'Nigeria', flag: '🇳🇬' },
  { slug: 'kenya', name: 'Kenya', flag: '🇰🇪' },
  { slug: 'ghana', name: 'Ghana', flag: '🇬🇭' },
  { slug: 'philippines', name: 'Philippines', flag: '🇵🇭' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[hsl(var(--paper))]/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-semibold tracking-tight text-[hsl(var(--ink))]">
              Edubase
            </span>
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.16em] text-[hsl(var(--verified))] font-mono">
              verified &amp; sourced
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/tools" className="hover:text-[hsl(var(--verified))] transition-colors">
              Tools
            </Link>
            <Link href="/scholarships" className="hover:text-[hsl(var(--verified))] transition-colors">
              Scholarships
            </Link>
            <Link href="/blog" className="hover:text-[hsl(var(--verified))] transition-colors">
              Guides
            </Link>
          </nav>

          <button
            aria-label="Search Edubase"
            className="flex items-center justify-center h-9 w-9 rounded-full border border-border hover:border-[hsl(var(--verified))] hover:text-[hsl(var(--verified))] transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar pb-2.5 -mt-0.5">
          {LIVE_COUNTRIES.map((c) => (
            <Link
              key={c.slug}
              href={`/tools/country/${c.slug}`}
              className="shrink-0 flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium hover:border-[hsl(var(--seal))] hover:bg-[hsl(var(--seal))]/10 transition-colors"
            >
              <span>{c.flag}</span>
              {c.name}
            </Link>
          ))}
          <Link
            href="/tools"
            className="shrink-0 text-xs font-medium text-[hsl(var(--verified))] px-3 py-1"
          >
            All countries →
          </Link>
        </div>
      </div>
    </header>
  );
}
