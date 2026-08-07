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
  ShieldCheck,
  Globe2,
  RefreshCw,
} from 'lucide-react';
import { HeroCardStack } from '@/components/home/HeroCardStack';

export const metadata: Metadata = {
  title: 'Edubase — Education Tools & Scholarship Tracker',
  description: 'Country-specific educational tools, exam practice, and a verified scholarship tracker. Every tool sourced and explained. Every scholarship linked to its official page.',
};

const CATEGORIES = [
  { slug: 'exam-practice', name: 'Exam Practice', desc: 'Mock tests & past questions', icon: ClipboardCheck },
  { slug: 'gpa-calculator', name: 'GPA & Grade Calculators', desc: 'Convert scores & aggregates', icon: Calculator },
  { slug: 'admission', name: 'Admission & Cutoff Tools', desc: 'Cutoffs & probability checkers', icon: GraduationCap },
  { slug: 'loans-funding', name: 'Loans & Funding', desc: 'Repayment & eligibility', icon: Banknote },
  { slug: 'budgeting', name: 'Budgeting & Fees', desc: 'Tuition & cost of study', icon: Wallet },
  { slug: 'study-abroad', name: 'Study Abroad', desc: 'Planning tools for going overseas', icon: Plane },
];

const TRUST = [
  { icon: ShieldCheck, label: 'Every figure sourced' },
  { icon: RefreshCw, label: 'Scholarships verified weekly' },
  { icon: Globe2, label: 'Built country by country' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative border-b border-border bg-dot-grid bg-hero-glow overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-[1.05fr_0.95fr] gap-12 md:gap-8 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[hsl(var(--verified))] mb-5">
              Tools &middot; scholarships &middot; guides
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-[1.08] text-[hsl(var(--ink))]">
              Every education tool,{' '}
              <span className="italic text-[hsl(var(--verified))]">sourced</span>. Every
              scholarship, verified.
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-md">
              Calculators, exam practice, and a scholarship tracker built for how each country&rsquo;s
              system actually works &mdash; not a generic global average.
            </p>

            <form action="/tools" method="GET" className="mt-8 max-w-md">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  name="q"
                  placeholder="Search tools…"
                  className="w-full rounded-sm border border-border bg-card/90 backdrop-blur pl-11 pr-28 py-3.5 text-sm shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 rounded-sm bg-[hsl(var(--ink))] text-[hsl(var(--paper))] px-4 text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Search
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <Link href="/tools" className="font-semibold text-[hsl(var(--verified))] inline-flex items-center gap-1">
                Browse all tools <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/scholarships" className="font-semibold text-[hsl(var(--verified))] inline-flex items-center gap-1">
                Browse scholarships <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <HeroCardStack />
        </div>

        {/* Trust strip */}
        <div className="relative border-t border-border">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-2">
            {TRUST.map((t, i) => (
              <div key={t.label} className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <t.icon className="h-3.5 w-3.5 text-[hsl(var(--seal))]" strokeWidth={1.75} />
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[hsl(var(--verified))] mb-2">
              Index
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold">Browse by category</h2>
          </div>
          <Link href="/tools" className="text-sm font-semibold text-[hsl(var(--verified))] hidden sm:block">
            All tools &rarr;
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.slug}
              href={`/tools?category=${c.slug}`}
              className="group relative rounded-sm border border-border bg-card p-6 hover:border-[hsl(var(--seal))] hover:shadow-md transition-all"
            >
              <span className="absolute top-4 right-5 font-mono text-[11px] text-muted-foreground/50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="h-10 w-10 rounded-full bg-[hsl(var(--ink))] flex items-center justify-center">
                <c.icon className="h-4.5 w-4.5 text-[hsl(var(--seal))]" strokeWidth={1.75} />
              </div>
              <p className="mt-4 font-serif text-base font-semibold">{c.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[hsl(var(--verified))] opacity-0 group-hover:opacity-100 transition-opacity">
                Browse <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Scholarships + Guides */}
      <section className="border-t border-border bg-dot-grid">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-6">
          <div className="rounded-sm border border-border bg-card p-8 relative overflow-hidden">
            <div className="h-11 w-11 rounded-full border-2 border-[hsl(var(--seal))] flex items-center justify-center">
              <BadgeCheck className="h-5 w-5 text-[hsl(var(--seal))]" strokeWidth={1.75} />
            </div>
            <h2 className="font-serif text-xl font-semibold mt-5">Verified scholarship tracker</h2>
            <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
              Every scholarship links to its official source. Closed ones stay tagged, not deleted,
              so you never chase a dead deadline.
            </p>
            <Link
              href="/scholarships"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--verified))]"
            >
              Browse scholarships <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="rounded-sm border border-border bg-card p-8 relative overflow-hidden">
            <div className="h-11 w-11 rounded-full border-2 border-[hsl(var(--seal))] flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-[hsl(var(--seal))]" strokeWidth={1.75} />
            </div>
            <h2 className="font-serif text-xl font-semibold mt-5">Policy & guide content</h2>
            <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
              Plain-language explainers on how aggregates, loans, and admissions actually work,
              cited to the official policy each time.
            </p>
            <Link
              href="/blog"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--verified))]"
            >
              Read guides <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
