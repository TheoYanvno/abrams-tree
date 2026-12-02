// Small emblems for the kinds of Christian literature: a cross in an arch for Holy Tradition, a scroll with the
// Chi-Rho for early writings, a spear and shield for legends of the saints, and a red Pascha egg for folk customs.
const BG = { tradition: '#7d1d18', early: '#5a4022', legend: '#2f4f6e', folk: '#3f6b48' };

export default function LitArt({ kind, className = 'lit-art' }) {
  return (
    <svg className={className} viewBox="0 0 100 80" aria-hidden="true">
      <defs><radialGradient id={`la-${kind}`} cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#f6dc8c" /><stop offset="1" stopColor="#c8963c" /></radialGradient></defs>
      <rect width="100" height="80" fill={`url(#la-${kind})`} />
      <rect x="4" y="4" width="92" height="72" fill="none" stroke={BG[kind]} strokeWidth="2" />
      {kind === 'tradition' && <g><path d="M30 70V36q0-20 20-22q20 2 20 22v34z" fill={BG.tradition} /><path d="M50 24v40M40 34h20M44 29h12M42 54l16-4" stroke="#f3d37a" strokeWidth="3" strokeLinecap="round" /></g>}
      {kind === 'early' && <g><rect x="28" y="16" width="44" height="50" fill="#efe3c3" stroke="#6a4a2a" /><ellipse cx="50" cy="16" rx="24" ry="4" fill="#d8c79f" stroke="#6a4a2a" /><ellipse cx="50" cy="66" rx="24" ry="4" fill="#d8c79f" stroke="#6a4a2a" /><path d="M50 26v32M43 31q14-6 14 4q0 8-14 4M40 34l20 16M60 34L40 50" stroke="#7d1d18" strokeWidth="2.6" fill="none" /></g>}
      {kind === 'legend' && <g><path d="M50 14l18 8v16q0 18-18 28q-18-10-18-28V22z" fill={BG.legend} stroke="#f3d37a" strokeWidth="2" /><path d="M50 22v38M38 34h24" stroke="#b3261e" strokeWidth="4" /><path d="M78 10L22 72" stroke="#6b4a2a" strokeWidth="2.5" /></g>}
      {kind === 'folk' && <g><ellipse cx="50" cy="44" rx="16" ry="21" fill="#b3261e" stroke="#6b120c" /><path d="M36 40q14 6 28 0M35 48q15 6 30 0" stroke="#f3d37a" strokeWidth="1.5" fill="none" /><path d="M50 30v8M46 34h8" stroke="#f3d37a" strokeWidth="1.6" /></g>}
    </svg>
  );
}
