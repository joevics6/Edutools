import { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { ScholarshipsBrowser } from '@/components/scholarships/ScholarshipsBrowser';

export const metadata: Metadata = {
  title: 'Scholarships — Verified Scholarship Tracker',
  description: 'A searchable, filterable directory of scholarships. Every listing links to its official source, and closed scholarships stay tagged rather than disappearing.',
};

export const revalidate = 1800;

export default async function ScholarshipsPage() {
  const [{ data: countries }, { data: scholarships }] = await Promise.all([
    supabase.from('countries').select('slug, name, flag_emoji').order('sort_order'),
    supabase
      .from('scholarships')
      .select('slug, title, summary, level, funding_type, deadline, is_closed, countries(slug, name, flag_emoji)')
      .eq('status', 'published')
      .order('deadline', { ascending: true }),
  ]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-14">
      <p className="text-xs uppercase tracking-[0.14em] font-mono text-[hsl(var(--verified))] mb-2">
        Scholarship tracker
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold">
        Every scholarship, verified and sourced
      </h1>
      <p className="mt-3 text-muted-foreground max-w-lg">
        Filter by country, level, and funding type. Closed scholarships stay tagged rather than
        being deleted, so you always know what already passed.
      </p>

      <div className="mt-10">
        <ScholarshipsBrowser
          countries={countries ?? []}
          scholarships={(scholarships ?? []) as any}
        />
      </div>
    </div>
  );
}
