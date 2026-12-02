import { crossFills } from './lib/prayerStudy.js';

// A progress bar of crosses that fill with gold from the foot up as the reader goes on.
// The three-bar Orthodox cross; the foot bar rises toward the good thief, on Christ's right.
const CROSS = 'M10 1h4v26h-4z M7 4h10v2.5H7z M3 8.5h18v3H3z M5 18.5L19 21.5V24L5 21z';

export default function CrossProgress({ percent, label, count = 10 }) {
  const fills = crossFills(percent, count);
  return (
    <div className="cross-bar" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100" aria-label={label}>
      {fills.map((f, i) => (
        <svg key={i} viewBox="0 0 24 28" aria-hidden="true">
          <defs><clipPath id={`cf-${i}-${Math.round(f * 100)}`}><rect x="0" y={28 - 28 * f} width="24" height={28 * f} /></clipPath></defs>
          <path d={CROSS} className="cross-empty" />
          {f > 0 && <path d={CROSS} className="cross-gold" clipPath={`url(#cf-${i}-${Math.round(f * 100)})`} />}
        </svg>
      ))}
      <span className="cross-pct">{percent}%</span>
    </div>
  );
}
