import { useState } from 'react';
import { CATEGORIES, SOURCES, HOW_TO_PRAY, KINDS, categoryById, prayerById, prayersIn, searchLibrary } from './data/library.js';
import { pageFor, route } from './lib/book.js';

// The Prayer Library on the Pray page: sixteen category tiles, a list of prayers for each, and a study page for
// every prayer (how it came about, its Scripture, its saint and how to pray it). Links are hash routes, so the
// book's QR codes can open a category (#pray/library/healing) or a prayer (#pray/prayer/jesus-prayer).

const Kind = ({ kind }) => <span className={`kind ${kind}`}>{KINDS[kind].label}</span>;
const firstLine = (t) => { const s = t.split('\n')[0]; return s.length > 90 ? `${s.slice(0, 88).replace(/\s+\S*$/, '')}…` : s; };

function PrayerRow({ p }) {
  return (
    <li>
      <a href={route('pray', 'prayer', p.id)}>
        <b>{p.title}</b> <Kind kind={p.kind} />
        <span className="muted">{firstLine(p.text)}</span>
      </a>
    </li>
  );
}

function Prayer({ p }) {
  const home = categoryById(p.cats[0]);
  const inBook = pageFor(route('pray', 'prayer', p.id));
  return (
    <article className="study">
      <a className="back" href={route('pray', 'library', home.id)}>‹ {home.name}</a>
      <h3>{p.title}</h3>
      <p><Kind kind={p.kind} /> {p.ref && <span className="muted">{p.ref}</span>}</p>
      <div className="ptext">{p.text.split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>
      <h4>How it came about</h4><p>{p.origin}</p>
      <h4>Where it draws from Scripture</h4>
      <ul className="refs">{p.scripture.map(([r, n]) => <li key={r}><b>{r}</b> {n}</li>)}</ul>
      <h4>The saint most known for it</h4><p>{p.saint}</p>
      <h4>How to pray it</h4><p>{p.how}</p>
      <p className="muted small">{KINDS[p.kind].source}{inBook && ` In the book: Volume ${inBook.volume}, page ${inBook.page}.`}</p>
      {p.cats.length > 1 && (
        <p className="also">Also in: {p.cats.slice(1).map((c) => <a key={c} className="chip" href={route('pray', 'library', c)}>{categoryById(c).name}</a>)}</p>
      )}
    </article>
  );
}

export default function Library({ route: r = {} }) {
  const [q, setQ] = useState('');
  const prayer = r.kind === 'prayer' ? prayerById(r.id) : null;
  const cat = r.kind === 'library' ? categoryById(r.id) : null;
  const found = q.trim() ? searchLibrary(q) : null;

  let body;
  if (prayer) body = <Prayer p={prayer} />;
  else if (cat) {
    body = (
      <>
        <a className="back" href={route('pray', 'library')}>‹ All categories</a>
        <h3><span aria-hidden="true">{cat.icon}</span> {cat.name}</h3>
        <p className="muted">{cat.blurb}</p>
        <ul className="plist">{prayersIn(cat.id).map((p) => <PrayerRow key={p.id} p={p} />)}</ul>
      </>
    );
  } else {
    body = (
      <>
        <label className="sr-only" htmlFor="libsearch">Search the prayer library</label>
        <input id="libsearch" className="libsearch" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search prayers, saints or verses" />
        {found ? (
          found.length ? <ul className="plist">{found.map((p) => <PrayerRow key={p.id} p={p} />)}</ul>
            : <p className="muted">No prayers match “{q}”.</p>
        ) : (
          <div className="ptiles">
            {CATEGORIES.map((c) => (
              <a key={c.id} className="ptile" href={route('pray', 'library', c.id)}>
                <span className="ticon" aria-hidden="true">{c.icon}</span>
                <span>{c.name}</span>
                <span className="count">{prayersIn(c.id).length} prayers</span>
              </a>
            ))}
          </div>
        )}
        <details className="howto">
          <summary>How to pray</summary>
          {HOW_TO_PRAY.map(([h, t]) => <div key={h}><h4>{h}</h4><p>{t}</p></div>)}
        </details>
        <p className="muted small">More prayers: {SOURCES.map((s, i) => (
          <span key={s.url}>{i > 0 && ' · '}<a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></span>
        ))}</p>
      </>
    );
  }

  return (
    <section className="card library" id="library" aria-labelledby="libhead">
      <h2 id="libhead">Prayer Library</h2>
      {!prayer && !cat && <p className="muted">Prayers of the Orthodox Church for every need, each with how it came about, its Scripture, its saint and how to pray it.</p>}
      {body}
    </section>
  );
}
