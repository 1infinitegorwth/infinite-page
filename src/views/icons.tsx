const paths = [
  // digital
  <g key="0"><rect x="6" y="10" width="36" height="24" rx="2" /><path d="M18 40h12M24 34v6" /><path d="M14 26l7-7 5 5 8-8" /></g>,
  // pr
  <g key="1"><circle cx="24" cy="24" r="16" /><path d="M8 24h32M24 8c5 5 5 27 0 32M24 8c-5 5-5 27 0 32" /></g>,
  // ooh
  <g key="2"><rect x="6" y="8" width="36" height="20" rx="1" /><path d="M16 28v14M32 28v14M12 42h24" /></g>,
  // measure
  <g key="3"><circle cx="20" cy="20" r="12" /><path d="M29 29l11 11" /><path d="M14 22l4-4 3 3 5-5" /></g>,
];

export function PillarIcon({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-ink" aria-hidden="true">
      {paths[i % paths.length]}
    </svg>
  );
}
