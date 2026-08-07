export function LedgerTexture() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="ledger-lines" width="100%" height="42" patternUnits="userSpaceOnUse">
            <line x1="0" y1="41.5" x2="100%" y2="41.5" stroke="hsl(var(--ink))" strokeOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ledger-lines)" />
      </svg>
      <div
        className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(var(--seal)) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 -left-24 h-[320px] w-[320px] rounded-full opacity-[0.10] blur-3xl"
        style={{ background: 'radial-gradient(circle, hsl(var(--verified)) 0%, transparent 70%)' }}
      />
      <svg
        className="absolute top-10 right-6 md:right-16 h-24 w-24 opacity-[0.5] hidden sm:block"
        viewBox="0 0 100 100"
        fill="none"
      >
        <circle cx="50" cy="50" r="46" stroke="hsl(var(--seal))" strokeWidth="1.25" strokeDasharray="2.5 4" />
        <circle cx="50" cy="50" r="34" stroke="hsl(var(--seal))" strokeWidth="1" />
      </svg>
    </div>
  );
}
