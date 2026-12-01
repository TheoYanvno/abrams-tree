import { useState } from 'react';
import { SAINTS, HOW_SAINTS, saintById } from './data/saints.js';

// The Saints: how the Church comes to call someone a saint, and the lives of saints from the apostles' time to
// our own century. #saints lists them; #saints/saint/<id> opens one.

function Saint({ s }) {
  return (
    <article className="study">
      <a className="back" href="#saints">‹ All saints</a>
      <h3>{s.name}</h3>
      <p><span className="kind">{s.kind}</span> <span className="muted">{s.lived} · {s.place}</span></p>
      <p className="muted small">Feast: {s.feast}</p>
      <h4>Life</h4><p>{s.life}</p>
      <h4>How the Church came to call them a saint</h4><p>{s.how}</p>
      <h4>Remembered for</h4><p>{s.known}</p>
    </article>
  );
}

export default function Saints({ route = {} }) {
  const [q, setQ] = useState('');
  const saint = route.kind === 'saint' ? saintById(route.id) : null;
  if (saint) return <section className="card library"><Saint s={saint} /></section>;
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = SAINTS.filter((s) => words.every((w) => `${s.name} ${s.kind} ${s.place} ${s.life}`.toLowerCase().includes(w)));
  return (
    <>
      <section className="card library" aria-labelledby="saints">
        <h2 id="saints">The Saints</h2>
        <p className="muted">Holy men and women from the apostles' time to our own century: who they were, and how the Church came to call them saints.</p>
        <label className="sr-only" htmlFor="saintsearch">Search the saints</label>
        <input id="saintsearch" className="libsearch" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, place or story" />
        <ul className="plist">{list.map((s) => (
          <li key={s.id}><a href={`#saints/saint/${s.id}`}><b>{s.name}</b> <span className="kind">{s.kind}</span><span className="muted">{s.lived} · Feast: {s.feast.split(';')[0]}</span></a></li>
        ))}</ul>
        {!list.length && <p className="muted">No saints match “{q}”.</p>}
      </section>
      <section className="card library" aria-labelledby="how">
        <h2 id="how">How someone becomes a saint</h2>
        {HOW_SAINTS.map(([h, t]) => <div key={h} className="howto"><h4>{h}</h4><p>{t}</p></div>)}
      </section>
    </>
  );
}
