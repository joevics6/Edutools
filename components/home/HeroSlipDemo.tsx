'use client';

import { useEffect, useState } from 'react';
import { ResultSlip } from '@/components/ResultSlip';

const DEMOS = [
  {
    country: '🇳🇬 Nigeria',
    heading: 'JAMB Aggregate — Result Slip',
    rows: [
      { label: 'UTME Score', value: '312 / 400' },
      { label: 'O-Level Points', value: '38 / 40' },
      { label: 'Post-UTME (30%)', value: '24.6' },
      { label: 'Aggregate Score', value: '78.4', emphasis: true },
    ],
  },
  {
    country: '🇰🇪 Kenya',
    heading: 'KCSE Mean Grade — Result Slip',
    rows: [
      { label: 'Total Points', value: '84' },
      { label: 'Subjects Counted', value: '7' },
      { label: 'Mean Points', value: '12.0' },
      { label: 'Mean Grade', value: 'B+', emphasis: true },
    ],
  },
  {
    country: '🇵🇭 Philippines',
    heading: 'GWA Converter — Result Slip',
    rows: [
      { label: 'Units Completed', value: '132' },
      { label: 'Grade Scale', value: '1.00–5.00' },
      { label: 'Computed GWA', value: '1.68', emphasis: true },
      { label: 'US GPA Equivalent', value: '3.62' },
    ],
  },
];

export function HeroSlipDemo() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % DEMOS.length), 4200);
    return () => clearInterval(id);
  }, []);

  const demo = DEMOS[index];

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        {DEMOS.map((d, i) => (
          <button
            key={d.country}
            onClick={() => setIndex(i)}
            aria-label={`Show ${d.country} demo`}
            className={`text-xs font-medium px-2.5 py-1 rounded-full border transition-colors ${
              i === index
                ? 'border-[hsl(var(--seal))] bg-[hsl(var(--seal))]/10 text-[hsl(var(--ink))]'
                : 'border-border text-muted-foreground hover:border-[hsl(var(--verified))]'
            }`}
          >
            {d.country}
          </button>
        ))}
      </div>
      <div key={demo.heading} className="stamp-in">
        <ResultSlip heading={demo.heading} rows={demo.rows} stampLabel="Live demo" />
      </div>
    </div>
  );
}
