import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight, BadgeCheck, Landmark, Calculator } from 'lucide-react';
import { HeroSlipDemo } from '@/components/home/HeroSlipDemo';

export const metadata: Metadata = {
  title: 'Edubase — Education Tools & Scholarship Tracker',
  description: 'Country-specific educational tools, exam practice, and a verified scholarship tracker. Every tool sourced and explained. Every scholarship linked to its official page.',
};

const COUNTRIES = [
  { slug: 'nigeria', name: 'Nigeria', flag: '🇳🇬', tools: 20 },
  { slug: 'kenya', name: 'Kenya', flag: '🇰🇪', tools: 13 },
  { slug: 'ghana', name: 'Ghana', flag: '🇬🇭', tools: 7 },
  { slug: 'philippines', name: 'Philippines', flag: '🇵🇭', tools: 8 },
];

const PILLARS = [
  {
    icon: Calculator,
    title: 'Country-specific tools',
    body: 'Cutoff calculators, GPA converters, and exam practice built around each country\u2019s actual grading system \u2014 not a generic global average.',
    href: '/tools',
    cta: 'Browse tools',
  },
  {
    icon: BadgeCheck,
    title: 'Verified scholarship tracker',
    body: 'Every scholarship links to its official source. Closed ones stay tagged, not deleted, so you never chase a dead deadline.',
    href: '/scholarships',
    cta: 'Browse scholarships',
  },
  {
    icon: Landmark,
    title: 'Policy & guide content',
    body: 'Plain-language explainers on how aggregates, loans, and admissions actually work \u2014 cited to the official policy each time.',
    href: '/blog',
    cta: 'Read guides',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[hsl(var(--verified))] mb-4">
              Nigeria &middot; Kenya &middot; Ghana &middot; Philippines &middot; more soon
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-[1.08] text-[hsl(var(--ink))]">
              Your results, your scholarships, your country&rsquo;s system.
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-md">
              Edubase builds calculators and trackers for how education actually works
              where you are &mdash; then sources every figure back to the official policy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-sm bg-[hsl(var(--ink))] text-[hsl(var(--paper))] px-5 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Find your country&rsquo;s tools <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/scholarships"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-semibold hover:border-[hsl(var(--verified))] hover:text-[hsl(var(--verified))] transition-colors"
              >
                Browse scholarships
              </Link>
            </div>
          </div>

          <HeroSlipDemo />
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map((p) => (
            <div key={p.title} className="rounded-sm border border-border p-6 flex flex-col bg-card">
              <p.icon className="h-6 w-6 text-[hsl(var(--seal))]" strokeWidth={1.75} />
              <h2 className="font-serif text-xl font-semibold mt-4">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{p.body}</p>
              <Link
                href={p.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[hsl(var(--verified))] hover:gap-2.5 transition-all"
              >
                {p.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Country hubs */}
      <section className="border-t border-border bg-muted/40">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold">Live country hubs</h2>
            <Link href="/tools" className="text-sm font-semibold text-[hsl(var(--verified))]">
              View all &rarr;
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                href={`/tools/country/${c.slug}`}
                className="group rounded-sm border border-border bg-card p-5 hover:border-[hsl(var(--seal))] transition-colors"
              >
                <span className="text-3xl">{c.flag}</span>
                <p className="font-serif text-lg font-semibold mt-3">{c.name}</p>
                <p className="font-mono text-xs text-muted-foreground mt-1">{c.tools} tools live</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[hsl(var(--verified))] opacity-0 group-hover:opacity-100 transition-opacity">
                  Open hub <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
