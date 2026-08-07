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
import { LedgerTexture } from '@/components/home/LedgerTexture';
import { Reveal } from '@/components/home/Reveal';

export const metadata: Metadata = {
  title: 'Edubase — Education Tools & Scholarship Tracker',
  description: 'Country-specific educational tools, exam practice, and a verified scholarship tracker. Every tool sourced and explained. Every scholarship linked to its official page.',
};

const CATEGORIES = [
  { slug: 'gpa-calculator', name: 'GPA & Grade Calculators', desc: 'Convert scores and aggregates to your school\u2019s exact scale.', icon: Calculator, featured: true },
  { slug: 'exam-practice', name: 'Exam Practice', desc: 'Mock tests and past questions.', icon: ClipboardCheck },
  { slug: 'admission', name: 'Admission & Cutoff Tools', desc: 'Cutoff marks and probability checkers.', icon: GraduationCap },
  { slug: 'loans-funding', name: 'Loans & Funding', desc: 'Repayment and eligibility calculators.', icon: Banknote },
  { slug: 'budgeting', name: 'Budgeting & Fees', desc: 'Tuition and cost-of-study tools.', icon: Wallet },
  { slug: 'study-abroad', name: 'Study Abroad', desc: 'Plan the cost of studying overseas.', icon: Plane },
];

const SOURCES = ['JAMB', 'WAEC', 'NUC', 'KUCCPS', 'HELB', 'NSFAS', 'CHED', 'NECO'];

const STATS = [
  { value: '10', label: 'countries mapped' },
  { value: '6', label: 'tool categories' },
  { value: '100%', label: 'sourced & cited' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative border-b border-border overflow-hidden">
        <LedgerTexture />
        <div className="relative max-w-3xl mx-auto px-4 py-20 md:py-28 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--seal))]/40 bg-[hsl(var(--seal))]/10 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[hsl(var(--ink))]">
            <BadgeCheck className="h-3.5 w-3.5 text-[hsl(var(--seal))]" />
            Verified &amp; sourced, country by country
          </span>

          <h1 className="mt-6 font-serif text-4xl md:text-6xl font-semibold leading-[1.06] text-[hsl(var(--ink))] tracking-tight">
            Education tools built for{' '}
            <span className="italic text-[hsl(var(--verified))]">your</span> country&rsquo;s system.
          </h1>
          <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Calculators, exam practice, and a scholarship tracker &mdash; every figure cited back
            to the official policy it came from.
          </p>

          <form action="/tools" method="GET" className="mt-9 max-w-lg mx-auto">
            <div className="relative shadow-[0_8px_30px_-12px_rgba(15,27,51,0.25)] rounded-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                name="q"
                placeholder="Search tools — GPA calculator, loan repayment…"
                className="w-full rounded-sm border border-border bg-card pl-11 pr-28 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--verified))]/40 focus:border-[hsl(var(--verified))] transition-shadow"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 rounded-sm bg-[hsl(var(--ink))] text-[hsl(var(--paper))] px-5 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Search
              </button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Link href="/tools" className="font-semibold text-[hsl(var(--verified))] inline-flex items-center gap-1 hover:gap-1.5 transition-all">
              Browse all tools <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="text-border">|</span>
            <Link href="/scholarships" className="font-semibold text-[hsl(var(--verified))] inline-flex items-center gap-1 hover:gap-1.5 transition-all">
              Browse scholarships <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Stat strip */}
          <div className="mt-14 flex items-center justify-center divide-x divide-border">
            {STATS.map((s) => (
              <div key={s.label} className="px-6 first:pl-0 last:pr-0">
                <p className="font-mono text-2xl md:text-3xl font-semibold text-[hsl(var(--ink))] tabular-nums">
                  {s.value}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-b border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground">
            Sourced from official bodies —
          </span>
          {SOURCES.map((s) => (
            <span key={s} className="text-xs font-mono font-medium text-muted-foreground/80">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Categories — bento layout */}
      <section className="max-w-6xl mx-auto px-4 py-20 md:py-24">
        <Reveal>
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] font-mono text-[hsl(var(--verified))] mb-2">
                Explore
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold">Browse by category</h2>
            </div>
            <Link href="/tools" className="text-sm font-semibold text-[hsl(var(--verified))] hidden sm:inline-flex items-center gap-1">
              All tools <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:auto-rows-[168px]">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06} className={c.featured ? 'md:col-span-2 md:row-span-1' : ''}>
              <Link
                href={`/tools?category=${c.slug}`}
                className={`group h-full rounded-sm border border-border bg-card p-6 flex flex-col justify-between hover:border-[hsl(var(--seal))] hover:shadow-[0_12px_30px_-15px_rgba(15,27,51,0.3)] hover:-translate-y-0.5 transition-all duration-200 ${
                  c.featured ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center justify-center h-11 w-11 rounded-full bg-[hsl(var(--seal))]/12">
                    <c.icon className="h-5 w-5 text-[hsl(var(--seal))]" strokeWidth={1.75} />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold">{c.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Scholarships + Guides */}
      <section className="border-t border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-24 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="relative h-full rounded-sm border border-border bg-card p-8 overflow-hidden">
              <div
                className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, hsl(var(--seal)) 0%, transparent 70%)' }}
              />
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[hsl(var(--seal))]/12">
                <BadgeCheck className="h-6 w-6 text-[hsl(var(--seal))]" strokeWidth={1.75} />
              </div>
              <h2 className="font-serif text-xl font-semibold mt-5">Verified scholarship tracker</h2>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                Every scholarship links to its official source. Closed ones stay tagged, not
                deleted, so you never chase a dead deadline.
              </p>
              <Link
                href="/scholarships"
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[hsl(var(--ink))] text-[hsl(var(--paper))] px-4 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Browse scholarships <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full rounded-sm border border-border bg-card p-8 overflow-hidden">
              <div
                className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, hsl(var(--verified)) 0%, transparent 70%)' }}
              />
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[hsl(var(--verified))]/12">
                <GraduationCap className="h-6 w-6 text-[hsl(var(--verified))]" strokeWidth={1.75} />
              </div>
              <h2 className="font-serif text-xl font-semibold mt-5">Policy &amp; guide content</h2>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                Plain-language explainers on how aggregates, loans, and admissions actually work,
                cited to the official policy each time.
              </p>
              <Link
                href="/blog"
                className="mt-6 inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-sm font-semibold hover:border-[hsl(var(--verified))] hover:text-[hsl(var(--verified))] transition-colors"
              >
                Read guides <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
