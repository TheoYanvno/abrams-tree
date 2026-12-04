import { useState } from 'react';
import { SAINTS, HOW_SAINTS, BLURBS, saintById } from './data/saints.js';
import { CATEGORIES, category, grouped, mainFeast, comingSaints, nextFeast } from './lib/saints.js';
import { longDate, daysUntil } from './lib/calendar.js';
import { today } from './lib/plans.js';
import SaintIcon from './SaintIcon.jsx';

// The Saints: a cream page like an illuminated book, with Doré's Last Supper over the title, a search, ways to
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
        <img className="hero-art" src="dore/202.jpg" alt="The Last Supper, engraving by Gustave Doré" />
        <div className="saints-title">
          <div className="title-row"><Laurel /><h1>Saints</h1><Laurel flip /></div>
          <p>Explore the lives, virtues, and feasts of the saints.</p>
        </div>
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
