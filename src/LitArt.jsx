import { plate, plateImage } from './lib/dore.js';

// The picture for a story of Christian literature: Doré's engraving of the Scripture passage the story touches,
// or, when it touches none he engraved, an emblem of its kind.
// The emblems: a cross in an arch for Holy Tradition, a scroll with the
// Chi-Rho for early writings, a bound codex with a clasp for ancient books, a spear and shield for legends of the saints, and a red Pascha egg for folk customs.
const BG = { tradition: '#7d1d18', early: '#5a4022', books: '#4a3560', legend: '#2f4f6e', folk: '#3f6b48' };

// Stories whose scene, or the Bible scene behind them, Doré engraved: story id → plate number in dore.json.
const STORY_PLATES = {
  'abraham-idols': 11, 'mamre-trinity': 12, 'isaiah-saw': 110, 'jeremiah-ark': 114, 'cave-ox-ass': 162, 'animals-kneel': 162,
  'palm-egypt': 164, dismas: 215, 'adam-skull': 212, 'red-egg': 220, 'theophany-water': 168, 'axion-gabriel': 161, 'john-oil': 236,
  'book-enoch': 6, 'book-jubilees': 39, 'book-adam-eve': 3, 'book-ezra-4': 132, 'book-baruch-2': 116, 'book-nicodemus': 219, 'book-infancy-thomas': 166,
};

/** The Doré plate for a story whose scene he engraved, or null. */
export const storyPlate = (story) => (story && STORY_PLATES[story.id] ? plate(STORY_PLATES[story.id]) : null);

export default function LitArt({ story, kind = story?.kind, className = 'lit-art' }) {
  const p = storyPlate(story);
  if (p) return <img className={`${className} engraving`} src={plateImage(p)} alt="" title={`${p.title}, Gustave Doré`} loading="lazy" />;
  return (
    <svg className={`${className} drawn`} viewBox="0 0 100 80" aria-hidden="true">
      <defs><radialGradient id={`la-${kind}`} cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#f6dc8c" /><stop offset="1" stopColor="#c8963c" /></radialGradient></defs>
      <rect width="100" height="80" fill={`url(#la-${kind})`} />
      <rect x="4" y="4" width="92" height="72" fill="none" stroke={BG[kind]} strokeWidth="2" />
      {kind === 'tradition' && <g><path d="M30 70V36q0-20 20-22q20 2 20 22v34z" fill={BG.tradition} /><path d="M50 24v40M40 34h20M44 29h12M42 54l16-4" stroke="#f3d37a" strokeWidth="3" strokeLinecap="round" /></g>}
      {kind === 'early' && <g><rect x="28" y="16" width="44" height="50" fill="#efe3c3" stroke="#6a4a2a" /><ellipse cx="50" cy="16" rx="24" ry="4" fill="#d8c79f" stroke="#6a4a2a" /><ellipse cx="50" cy="66" rx="24" ry="4" fill="#d8c79f" stroke="#6a4a2a" /><path d="M50 26v32M43 31q14-6 14 4q0 8-14 4M40 34l20 16M60 34L40 50" stroke="#7d1d18" strokeWidth="2.6" fill="none" /></g>}
      {kind === 'books' && <g><rect x="32" y="16" width="36" height="50" rx="2" fill={BG.books} stroke="#f3d37a" strokeWidth="2" /><path d="M36 16v50" stroke="#2a1d38" strokeWidth="3" /><path d="M50 28v20M43 35h14" stroke="#f3d37a" strokeWidth="2.6" /><rect x="64" y="36" width="10" height="8" rx="1.5" fill="#c8963c" stroke="#6a4a2a" /></g>}
      {kind === 'legend' && <g><path d="M50 14l18 8v16q0 18-18 28q-18-10-18-28V22z" fill={BG.legend} stroke="#f3d37a" strokeWidth="2" /><path d="M50 22v38M38 34h24" stroke="#b3261e" strokeWidth="4" /><path d="M78 10L22 72" stroke="#6b4a2a" strokeWidth="2.5" /></g>}
      {kind === 'folk' && <g><ellipse cx="50" cy="44" rx="16" ry="21" fill="#b3261e" stroke="#6b120c" /><path d="M36 40q14 6 28 0M35 48q15 6 30 0" stroke="#f3d37a" strokeWidth="1.5" fill="none" /><path d="M50 30v8M46 34h8" stroke="#f3d37a" strokeWidth="1.6" /></g>}
    </svg>
  );
}
