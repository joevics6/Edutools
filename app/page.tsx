import Link from 'next/link';
import { Metadata } from 'next';
import {
  ArrowRight,
  Search,
  BadgeCheck,
  Calculator,
  ClipboardCheck,
  GraduationCap,
  Banknote,
  Wallet,
  Plane,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Edubase — Education Tools & Scholarship Tracker',
  description: 'Country-specific educational tools, exam practice, and a verified scholarship tracker. Every tool sourced and explained. Every scholarship linked to its official page.',
};

const CATEGORIES = [
  { slug: 'exam-practice', name: 'Exam Practice', icon: ClipboardCheck },
  { slug: 'gpa-calculator', name: 'GPA & Grade Calculators', icon: Calculator },
  { slug: 'admission', name: 'Admission & Cutoff Tools', icon: GraduationCap },
  { slug: 'loans-funding', name: 'Loans & Funding', icon: Banknote },
  { slug: 'budgeting', name: 'Budgeting & Fees', icon: Wallet },
  { slug: 'study-abroad', name: 'Study Abroad', icon: Plane },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-16 md:py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[hsl(var(--verified))] mb-4">
            10 countries &middot; tools, guides & a verified scholarship tracker
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-[1.08] text-[hsl(var(--ink))]">
            Every education tool and scholarship, sourced and explained.
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
            Calculators, exam practice, and a scholarship tracker built for how each country&rsquo;s
            system actually works &mdash; not a generic global average.
          </p>

          <form action="/tools" method="GET" className="mt-8 max-w-lg mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                name="q"
                placeholder="Search tools — e.g. GPA calculator, loan repayment…"
                className="w-full rounded-sm border border-border bg-card pl-11 pr-28 py-3.5 text-sm"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 rounded-sm bg-[hsl(var(--ink))] text-[hsl(var(--paper))] px-4 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Search
              </button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Link href="/tools" className="font-semibold text-[hsl(var(--verified))] inline-flex items-center gap-1">
              Browse all tools <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="text-border">|</span>
            <Link href="/scholarships" className="font-semibold text-[hsl(var(--verified))] inline-flex items-center gap-1">
              Browse scholarships <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold">Browse by category</h2>
          <Link href="/tools" className="text-sm font-semibold text-[hsl(var(--verified))]">
            All tools &rarr;
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/tools?category=${c.slug}`}
              className="group rounded-sm border border-border bg-card p-5 flex items-start gap-3.5 hover:border-[hsl(var(--seal))] transition-colors"
            >
              <c.icon className="h-5 w-5 text-[hsl(var(--seal))] shrink-0 mt-0.5" strokeWidth={1.75} />
              <div>
                <p className="font-serif text-base font-semibold">{c.name}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[hsl(var(--verified))] opacity-0 group-hover:opacity-100 transition-opacity">
                  Browse <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Scholarships + Guides */}
      <section className="border-t border-border bg-muted/40">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 grid md:grid-cols-2 gap-6">
          <div className="rounded-sm border border-border bg-card p-7">
            <BadgeCheck className="h-6 w-6 text-[hsl(var(--seal))]" strokeWidth={1.75} />
            <h2 className="font-serif text-xl font-semibold mt-4">Verified scholarship tracker</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Every scholarship links to its official source. Closed ones stay tagged, not deleted,
              so you never chase a dead deadline.
            </p>
            <Link
              href="/scholarships"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--verified))]"
            >
              Browse scholarships <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="rounded-sm border border-border bg-card p-7">
            <GraduationCap className="h-6 w-6 text-[hsl(var(--seal))]" strokeWidth={1.75} />
            <h2 className="font-serif text-xl font-semibold mt-4">Policy & guide content</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Plain-language explainers on how aggregates, loans, and admissions actually work,
              cited to the official policy each time.
            </p>
            <Link
              href="/blog"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--verified))]"
            >
              Read guides <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
