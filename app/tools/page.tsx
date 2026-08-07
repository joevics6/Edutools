import { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import { ToolsBrowser } from '@/components/tools/ToolsBrowser';

export const metadata: Metadata = {
  title: 'Tools — Calculators, Practice Tests & Checkers',
  description: 'Browse every Edubase tool by country and category — GPA calculators, exam practice, admission checkers, loan and budget tools.',
};

export const revalidate = 3600;

export default async function ToolsIndexPage({
  searchParams,
}: {
  searchParams?: { q?: string; category?: string; country?: string };
}) {
  const [{ data: countries }, { data: categories }] = await Promise.all([
    supabase.from('countries').select('slug, name, flag_emoji').order('sort_order'),
    supabase.from('categories').select('slug, name').order('name'),
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <p className="text-xs uppercase tracking-[0.14em] font-mono text-[hsl(var(--verified))] mb-2">
        Tools
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold">
        Calculators, practice tests & checkers
      </h1>
      <p className="mt-3 text-muted-foreground max-w-lg">
        Search by name, or filter by country and category. Every tool cites the official policy
        it&rsquo;s built from.
      </p>

      <div className="mt-8">
        <ToolsBrowser
          countries={countries ?? []}
          categories={categories ?? []}
          initialQuery={searchParams?.q ?? ''}
          initialCategory={searchParams?.category ?? 'all'}
          initialCountry={searchParams?.country ?? 'all'}
        />
      </div>
    </div>
  );
}
