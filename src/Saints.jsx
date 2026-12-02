import { useState } from 'react';
import { SAINTS, HOW_SAINTS, BLURBS, saintById } from './data/saints.js';
import { CATEGORIES, category, grouped, mainFeast, comingSaints, nextFeast } from './lib/saints.js';
import { longDate, daysUntil } from './lib/calendar.js';
import { today } from './lib/plans.js';
import SaintIcon from './SaintIcon.jsx';

// The Saints: a cream page like an illuminated book, with stained-glass windows over the title, a search, ways to
// sort (feast day, kind of saint, A–Z), the saints whose feasts come next, and a card for every saint.
// #saints lists them; #saints/saint/<id> opens one.

const Laurel = ({ flip }) => (
  <svg className={`laurel${flip ? ' flip' : ''}`} viewBox="0 0 40 90" aria-hidden="true">
    <path d="M30 86 Q8 60 20 6" fill="none" stroke="currentColor" strokeWidth="2" />
    {[14, 26, 38, 50, 62, 74].map((y, i) => (
      <g key={y}>
        <ellipse cx={i < 3 ? 14 + i * 1.2 : 15 + i} cy={y} rx="7" ry="3" transform={`rotate(-35 ${14 + i} ${y})`} fill="currentColor" />
        <ellipse cx={i < 3 ? 26 - i * 0.4 : 28 - i * 0.2} cy={y + 5} rx="6" ry="2.6" transform={`rotate(35 ${26} ${y + 5})`} fill="currentColor" />
      </g>
    ))}
  </svg>
);

// A stained-glass window: a pointed arch of leaded panes around a haloed figure.
const PANES = ['#b8322a', '#2f5e9e', '#d9a43c', '#3f7d4f', '#7d3f8e', '#c45a2a'];
function Window({ seed = 0 }) {
  const c = (i) => PANES[(i + seed) % PANES.length];
  return (
    <svg className="glass" viewBox="0 0 100 180" aria-hidden="true">
      <defs><clipPath id={`arch${seed}`}><path d="M6 180V60Q6 8 50 4q44 4 44 56v120z" /></clipPath></defs>
      <g clipPath={`url(#arch${seed})`}>
        <rect width="100" height="180" fill="#e8d9b5" />
        {Array.from({ length: 9 }, (_, r) => Array.from({ length: 5 }, (_, q) => (
          <rect key={`${r}${q}`} x={q * 20} y={r * 20} width="20" height="20" fill={c(r * 5 + q)} opacity=".55" stroke="#3a2a1a" strokeWidth="1.4" />
        )))}
        <circle cx="50" cy="54" r="22" fill="#f3d37a" stroke="#3a2a1a" strokeWidth="2" />
        <circle cx="50" cy="56" r="10" fill="#e9c39a" stroke="#3a2a1a" strokeWidth="1.4" />
        <path d="M24 180q2-80 26-108q24 28 26 108z" fill={c(1)} stroke="#3a2a1a" strokeWidth="2" />
        <path d="M38 180q2-60 12-92q10 32 12 92z" fill={c(2)} stroke="#3a2a1a" strokeWidth="1.6" />
        <path d="M44 98l6-8 6 8-6 22z" fill="#f3d37a" stroke="#3a2a1a" strokeWidth="1.2" />
      </g>
      <path d="M6 180V60Q6 8 50 4q44 4 44 56v120" fill="none" stroke="#b08a3a" strokeWidth="5" />
    </svg>
  );
}

function SaintCard({ s, note }) {
  return (
    <article className="saint-card">
      <SaintIcon id={s.id} />
      <div className="saint-card-body">
        <h3>{s.name}</h3>
        <p className="feastline"><b>Feast:</b> <span className="nowrap">{mainFeast(s)}</span>{note && <span className="soon">{note}</span>}</p>
        <p className="blurb">{BLURBS[s.id]}</p>
        <a className="profile-btn" href={`#saints/saint/${s.id}`}>View Profile <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}

function Profile({ s }) {
  const next = nextFeast(s, today());
  return (
    <div className="saints-page">
      <article className="saint-profile">
        <a className="back" href="#saints">‹ All saints</a>
        <div className="profile-head">
          <SaintIcon id={s.id} label={s.name} className="saint-icon big" />
          <div>
            <p className="eyebrow">{category(s)}</p>
            <h2>{s.name}</h2>
            <p className="kindline">{s.kind}</p>
            <dl className="facts">
              <div><dt>Lived</dt><dd>{s.lived}</dd></div>
              <div><dt>Where</dt><dd>{s.place}</dd></div>
              <div><dt>Feast</dt><dd>{s.feast}</dd></div>
              {next && <div><dt>Next feast</dt><dd>{longDate(next.date)}</dd></div>}
            </dl>
          </div>
        </div>
        <h3>Life</h3><p>{s.life}</p>
        <h3>How the Church came to call {s.id === 'theotokos' ? 'her' : 'them'} a saint</h3><p>{s.how}</p>
        <h3>Remembered for</h3><p>{s.known}</p>
      </article>
    </div>
  );
}

const SORTS = [['all', 'All Saints'], ['feast', 'By Feast Day'], ['category', 'By Category'], ['az', 'By A–Z']];

export default function Saints({ route = {} }) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('all');
  const [cat, setCat] = useState('');
  const saint = route.kind === 'saint' ? saintById(route.id) : null;
  if (saint) return <Profile s={saint} />;

  const now = today();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  let list = SAINTS.filter((s) => words.every((w) => `${s.name} ${s.kind} ${s.place} ${s.life} ${s.feast}`.toLowerCase().includes(w)));
  if (sort === 'category' && cat) list = list.filter((s) => category(s) === cat);
  const groups = grouped(list, sort === 'all' ? 'none' : sort);
  const coming = comingSaints(now, 4);
  const featured = coming[0];
  const next3 = coming.slice(1);
  const when = (date) => { const d = daysUntil(now, date); return d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : `In ${d} days`; };

  return (
    <div className="saints-page">
      <header className="saints-hero">
        <Window seed={0} />
        <div className="saints-title">
          <svg className="arc" viewBox="0 0 160 40" aria-hidden="true"><path d="M10 38Q80-8 150 38" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M80 8v26M71 16h18" stroke="currentColor" strokeWidth="3.5" /></svg>
          <div className="title-row"><Laurel /><h1>Saints</h1><Laurel flip /></div>
          <p>Explore the lives, virtues, and feasts of the saints.</p>
        </div>
        <Window seed={3} />
      </header>

      <div className="saints-tools">
        <label className="saint-search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          <span className="sr-only">Search the saints</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search saints (e.g., St. Nicholas, St. Herman)…" />
        </label>
        <div className="saint-sorts" role="group" aria-label="Sort the saints">
          {SORTS.map(([id, label]) => (
            id === 'category' ? (
              <label key={id} className={`sort-chip${sort === id ? ' on' : ''}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8" r="1.5" /></svg>
                <select aria-label="By category" value={sort === id ? cat : ''} onChange={(e) => { setSort('category'); setCat(e.target.value); }} onClick={() => setSort('category')}>
                  <option value="">By Category</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
            ) : (
              <button key={id} type="button" className={`sort-chip${sort === id ? ' on' : ''}`} aria-pressed={sort === id} onClick={() => { setSort(id); setCat(''); }}>
                {id === 'feast' && <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></svg>}
                {id === 'az' && <span className="az" aria-hidden="true">A<sup>z</sup></span>}
                {label}
              </button>
            )
          ))}
        </div>
      </div>

      {!q && sort === 'all' && (
        <>
          <section className="featured-saint" aria-labelledby="featured">
            <SaintIcon id={featured.s.id} label={featured.s.name} className="saint-icon fs-icon" />
            <div className="fs-body">
              <p className="eyebrow">Featured Saint · {when(featured.f.date)}</p>
              <h2 id="featured">{featured.s.name}</h2>
              <p className="kindline">{featured.s.kind}</p>
              <p>{BLURBS[featured.s.id]} {featured.s.known}</p>
              <a className="profile-btn big" href={`#saints/saint/${featured.s.id}`}>Read Biography <span aria-hidden="true">→</span></a>
            </div>
          </section>
          <h2 className="divider"><span>Feasts Coming Up</span></h2>
          <div className="saint-grid">{next3.map(({ s, f }) => <SaintCard key={s.id} s={s} note={when(f.date)} />)}</div>
        </>
      )}

      {groups.map(({ title, saints }) => (
        <section key={title || 'all'} aria-label={title || 'All saints'}>
          <h2 className="divider"><span>{title || (q ? 'Search results' : 'All Saints')}</span></h2>
          <div className="saint-grid">{saints.map((s) => <SaintCard key={s.id} s={s} />)}</div>
        </section>
      ))}
      {!list.length && <p className="empty">No saints match “{q}”.</p>}

      <section className="how-saints" aria-labelledby="how">
        <h2 className="divider" id="how"><span>How someone becomes a saint</span></h2>
        <div className="how-grid">{HOW_SAINTS.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div>
      </section>
      <div className="end-cross" aria-hidden="true">✝</div>
    </div>
  );
}
